import db from "../assets/preparation.json";
import type { Item, LoanRequest, User } from "../types/user";
import { findUser } from "./users";
import { getItemById } from "./items";
import { addLoan, getActiveLoan } from "./loans";
import { loadTable, saveTable } from "./storage";
import { today } from "../utils/date";
import { newId } from "../utils/id";

// The loan requests, saved on the phone so they're still there after a restart.
// The first time, they come from preparation.json.
const loanRequests: LoanRequest[] = loadTable("loanRequests", db.loanRequests as LoanRequest[]);
const saveRequests = () => saveTable("loanRequests", loanRequests);

// A request together with the item and the person asking, ready to show on screen.
export type IncomingRequest = {
  request: LoanRequest;
  item: Item;
  requester: User | undefined; // undefined if that user no longer exists
};

// Requests from other people to borrow items that `ownerId` owns, newest first.
export const getIncomingRequests = (ownerId: string): IncomingRequest[] =>
  loanRequests
    .map((request) => ({
      request,
      item: getItemById(request.itemId),
      requester: findUser(request.requesterId),
    }))
    .filter((r): r is IncomingRequest => r.item?.ownerId === ownerId)
    .sort((a, b) => b.request.requestedAt.localeCompare(a.request.requestedAt));

// Approve: the request becomes "accepted" and a loan starts (shown on the Loans page).
// Other pending requests for the same item are declined, since it can only be lent to one person.
// Returns false if nothing happened, e.g. the item is already lent out to someone else.
export const approveRequest = (requestId: string): boolean => {
  const request = loanRequests.find((r) => r.id === requestId);
  if (!request || request.status !== "pending") return false;
  if (getActiveLoan(request.itemId)) return false; // already out: it can't be lent twice

  request.status = "accepted";
  addLoan(request.itemId, request.requesterId);

  loanRequests
    .filter((r) => r.itemId === request.itemId && r.status === "pending")
    .forEach((r) => (r.status = "declined"));
  saveRequests();
  return true;
};

// Decline: the request becomes "declined"; nothing else changes.
export const declineRequest = (requestId: string) => {
  const request = loanRequests.find((r) => r.id === requestId);
  if (!request || request.status !== "pending") return;
  request.status = "declined";
  saveRequests();
};

// How many requests for `ownerId`'s items still wait for an answer (shown as a badge in the menu).
export const getPendingRequestCount = (ownerId: string) =>
  getIncomingRequests(ownerId).filter((r) => r.request.status === "pending").length;

// True if `userId` already asked for this item and the owner hasn't answered yet.
export const hasPendingRequest = (itemId: string, userId: string) => !!getPendingRequest(itemId, userId);

// Borrower: "Can I borrow this?". The owner sees it on their Loan requests page.
// Returns false if nothing was sent: the item doesn't exist, it's your own,
// or you already have a request for it waiting for an answer.
export const createRequest = (itemId: string, requesterId: string, message: string): boolean => {
  const item = getItemById(itemId);
  if (!item || item.ownerId === requesterId) return false;
  if (hasPendingRequest(itemId, requesterId)) return false;

  loanRequests.push({
    id: newId("r"),
    itemId,
    requesterId,
    requestedAt: today(),
    status: "pending",
    message: message.trim() || undefined, // no empty speech bubble on the owner's page
  });
  saveRequests();
  return true;
};

// A request you sent, with the item and its owner, ready to show on screen.
export type SentRequest = {
  request: LoanRequest;
  item: Item;
  owner: User | undefined; // undefined if that user no longer exists
};

// Requests `userId` sent to borrow other people's things, newest first.
export const getSentRequests = (userId: string): SentRequest[] =>
  loanRequests
    .filter((r) => r.requesterId === userId)
    .flatMap((request) => {
      const item = getItemById(request.itemId);
      if (!item) return []; // item was removed: skip
      return [{ request, item, owner: findUser(item.ownerId) }];
    })
    .sort((a, b) => b.request.requestedAt.localeCompare(a.request.requestedAt));

// Borrower: take back a request the owner hasn't answered yet. It disappears for both.
export const cancelRequest = (requestId: string, userId: string) => {
  const index = loanRequests.findIndex(
    (r) => r.id === requestId && r.requesterId === userId && r.status === "pending"
  );
  if (index === -1) return;
  loanRequests.splice(index, 1);
  saveRequests();
};

// Your unanswered request for this item, if there is one (used by the Cancel request button).
export const getPendingRequest = (itemId: string, userId: string) =>
  loanRequests.find((r) => r.itemId === itemId && r.requesterId === userId && r.status === "pending");
