import { strings } from "../screens/strings";

export const firstName = (name: string) => name.split(" ")[0];

export type Category = "book" | "tool" | "clothes";


export const CATEGORIES: { value: Category; label: string }[] = [
  { value: "book", label: strings.categories.book },
  { value: "tool", label: strings.categories.tool },
  { value: "clothes", label: strings.categories.clothes },
] as const; 

type BaseItem = {
  id: string;
  ownerId: string;        // -> User.id
  name: string;           // book title or tool name
  imageUrls: string[];    // photos, the first one is the cover (empty = no photo)
  addedAt: string;        // "YYYY-MM-DD"
};

export type BookItem = BaseItem & {
  category: "book";
  details: { author: string; isbn: string | null };
};

export type ToolItem = BaseItem & {
  category: "tool";
  details: { brand: string; model: string; condition: "new" | "good" | "worn" };
};

export type ClothesItem = BaseItem & {
  category: "clothes";
  details: { brand: string; size: string; condition: "new" | "good" | "worn" | "new with price tag" };
};

export type Item = BookItem | ToolItem | ClothesItem;

export type Loan = {
  id: string;
  itemId: string;         // -> Item.id
  borrowerId: string;
  loanedAt: string;
  dueAt: string;
  returnedAt: string | null;
  returnReportedAt?: string | null; // the borrower says they've handed it back; the owner still has to confirm
};

export type LoanRequest = {
  id: string;
  itemId: string;         // -> Item.id
  requesterId: string;
  requestedAt: string;
  status: "pending" | "accepted" | "declined";
  message?: string;
};

// Pictures a group can have (Ionicons names), shown in a coloured square.
export const GROUP_ICONS = ["home", "heart", "bicycle", "briefcase", "football", "school"] as const;
export type GroupIcon = (typeof GROUP_ICONS)[number];

// People who lend to each other, e.g. "Neighbours".
export type Group = {
  id: string;
  name: string;
  icon: GroupIcon;
  createdBy: string;      // -> User.id
  createdAt: string;      // "YYYY-MM-DD"
};

// Who is in which group. One row per person per group, so a person can be in many groups.
export type GroupMember = {
  groupId: string;        // -> Group.id
  userId: string;         // -> User.id
  role: "admin" | "member"; // admins can add people
};

export type Database = {
  users: User[];          // User type unchanged
  items: Item[];
  loans: Loan[];
  loanRequests: LoanRequest[];
  groups: Group[];
  groupMembers: GroupMember[];
};

export type User = {
  id: string;
  email: string;
  name: string;
  address: string;
  phoneNumber: string;
  avatarUri?: string; // profile picture, local file uri; none = silhouette is shown
}
