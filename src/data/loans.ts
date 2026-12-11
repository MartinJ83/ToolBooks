import db from "../assets/preparation.json";
import type { Item, Loan, User } from "../types/user";
import { findUser } from "./users";
import { getItemById } from "./items";
import { addDays, today } from "../utils/date";
import { newId } from "../utils/id";
import { loadTable, saveTable } from "./storage";

// The loans, saved on the phone so they're still there after a restart.
// The first time, they come from preparation.json.
const loans: Loan[] = loadTable("loans", db.loans as Loan[]);
const saveLoans = () => saveTable("loans", loans);

export type LoanStatus = "active" | "overdue" | "returned";

// A loan together with its item and the other person, ready to show on screen.
export type LoanEntry = {
  loan: Loan;
  item: Item;
  otherPerson: User | undefined; // borrower when lent out, owner when borrowed
  status: LoanStatus;
};


const getStatus = (loan: Loan): LoanStatus => {
  if (loan.returnedAt) return "returned";
  return loan.dueAt < today() ? "overdue" : "active"; // "YYYY-MM-DD" strings compare correctly
};

// How long a new loan lasts before it's due back.
export const LOAN_DAYS = 14;

// Starts a new loan from today, e.g. when a loan request is approved.
export const addLoan = (itemId: string, borrowerId: string) => {
  const loanedAt = today();
  loans.push({
    id: newId("l"),
    itemId,
    borrowerId,
    loanedAt,
    dueAt: addDays(loanedAt, LOAN_DAYS),
    returnedAt: null,
  });
  saveLoans();
};

// How many days "Extend loan" adds.
export const EXTEND_DAYS = 7;

const findLoan = (loanId: string) => loans.find((l) => l.id === loanId);

// Owner: the item is back. The loan becomes "returned" and the item available again.
export const markReturned = (loanId: string) => {
  const loan = findLoan(loanId);
  if (!loan) return;
  loan.returnedAt = today();
  saveLoans();
};

// Owner: give the borrower EXTEND_DAYS more days, counted from the due date,
// or from today if it's already overdue (so an overdue loan becomes active again).
export const extendLoan = (loanId: string) => {
  const loan = findLoan(loanId);
  if (!loan) return;
  const from = loan.dueAt < today() ? today() : loan.dueAt;
  loan.dueAt = addDays(from, EXTEND_DAYS);
  saveLoans();
};

// Borrower: "I've returned it". The owner sees this and confirms with markReturned.
export const reportReturned = (loanId: string) => {
  const loan = findLoan(loanId);
  if (!loan) return;
  loan.returnReportedAt = today();
  saveLoans();
};

// The new due date "Extend loan" would give, shown in its confirmation.
export const extendedDueDate = (loan: Loan) =>
  addDays(loan.dueAt < today() ? today() : loan.dueAt, EXTEND_DAYS);



// The loan an item is out on right now (not returned yet), or undefined if it's at home.
export const getActiveLoan = (itemId: string) => {
  const loan = loans.find((l) => l.itemId === itemId && !l.returnedAt);
  if (!loan) return undefined;
  return { loan, status: getStatus(loan), borrower: findUser(loan.borrowerId) };
};

// Loans for `userId`, split into items they lent out and items they borrowed.
// Not-yet-returned loans first, soonest due date first.
export const getLoansForUser = (userId: string) => {
  const entries = loans.flatMap((loan) => {
    const item = getItemById(loan.itemId);
    if (!item) return []; // item was removed: skip
    return [{ loan, item, status: getStatus(loan) }];
  });

  const sortLoans = (a: LoanEntry, b: LoanEntry) =>
    Number(a.status === "returned") - Number(b.status === "returned") ||
    a.loan.dueAt.localeCompare(b.loan.dueAt);

  const lentOut: LoanEntry[] = entries
    .filter((e) => e.item.ownerId === userId)
    .map((e) => ({ ...e, otherPerson: findUser(e.loan.borrowerId) }))
    .sort(sortLoans);

  const borrowed: LoanEntry[] = entries
    .filter((e) => e.loan.borrowerId === userId)
    .map((e) => ({ ...e, otherPerson: findUser(e.item.ownerId) }))
    .sort(sortLoans);

  return { lentOut, borrowed };
};
