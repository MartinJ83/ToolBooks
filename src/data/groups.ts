import db from "../assets/preparation.json";
import type { Group, GroupIcon, GroupMember, Item, User } from "../types/user";
import { getItemsByOwner } from "./items";
import { getActiveLoan } from "./loans";
import { findUser, getUsersExcept } from "./users";
import { today } from "../utils/date";
import { newId } from "../utils/id";
import { loadTable, saveTable } from "./storage";

// Groups and who is in them, saved on the phone so they're still there after a restart.
// The first time, they come from preparation.json.
const groups: Group[] = loadTable("groups", db.groups as Group[]);
const groupMembers: GroupMember[] = loadTable("groupMembers", db.groupMembers as GroupMember[]);

// ---------- Types for the screens ----------

export type GroupItemStatus = "available" | "onLoan" | "overdue";

// An item owned by a group member, with who owns it and whether it's lent out.
export type GroupItemEntry = {
  item: Item;
  owner: User | undefined;
  status: GroupItemStatus;
  borrower: User | undefined; // who has it, when it's lent out
};

// A member with a few numbers about their things.
export type MemberEntry = {
  user: User;
  role: GroupMember["role"];
  itemCount: number; // items they own
  lentOut: number; // of those, how many are lent out now
  overdue: number; // of those, how many are overdue
};

// A group with the numbers shown on its card and at the top of its page.
// Nothing is stored: everything is counted from items and loans, so it's always up to date.
export type GroupSummary = {
  group: Group;
  creator: User | undefined;
  members: User[];
  itemCount: number;
  onLoan: number;
  overdue: number;
};

// ---------- Reading ----------

const memberIdsOf = (groupId: string) =>
  groupMembers.filter((m) => m.groupId === groupId).map((m) => m.userId);

// Every item owned by someone in the group, with its loan status.
export const getGroupItems = (groupId: string): GroupItemEntry[] =>
  memberIdsOf(groupId)
    .flatMap((userId) => getItemsByOwner(userId))
    .map((item) => {
      const active = getActiveLoan(item.id);
      const status: GroupItemStatus = !active ? "available" : active.status === "overdue" ? "overdue" : "onLoan";
      return { item, owner: findUser(item.ownerId), status, borrower: active?.borrower };
    })
    .sort((a, b) => a.item.name.localeCompare(b.item.name));

const summarize = (group: Group): GroupSummary => {
  const items = getGroupItems(group.id);
  return {
    group,
    creator: findUser(group.createdBy),
    members: memberIdsOf(group.id).flatMap((id) => findUser(id) ?? []), // skip users that no longer exist
    itemCount: items.length,
    onLoan: items.filter((i) => i.status !== "available").length, // overdue items are on loan too
    overdue: items.filter((i) => i.status === "overdue").length,
  };
};

// The groups `userId` is a member of, newest first.
export const getGroupsForUser = (userId: string): GroupSummary[] =>
  groupMembers
    .filter((m) => m.userId === userId)
    .flatMap((m) => groups.find((g) => g.id === m.groupId) ?? [])
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(summarize);

export const getGroupById = (groupId: string): GroupSummary | undefined => {
  const group = groups.find((g) => g.id === groupId);
  return group ? summarize(group) : undefined;
};

// The members with their numbers. Admins first, then by name.
export const getGroupMembers = (groupId: string): MemberEntry[] => {
  const items = getGroupItems(groupId);
  return groupMembers
    .filter((m) => m.groupId === groupId)
    .flatMap((m) => {
      const user = findUser(m.userId);
      if (!user) return [];
      const own = items.filter((i) => i.item.ownerId === user.id);
      return [{
        user,
        role: m.role,
        itemCount: own.length,
        lentOut: own.filter((i) => i.status !== "available").length,
        overdue: own.filter((i) => i.status === "overdue").length,
      }];
    })
    .sort((a, b) => Number(b.role === "admin") - Number(a.role === "admin") || a.user.name.localeCompare(b.user.name));
};

export const isGroupAdmin = (groupId: string, userId: string) =>
  groupMembers.some((m) => m.groupId === groupId && m.userId === userId && m.role === "admin");

// Everyone who could be added to the group (not in it yet), by name.
export const getUsersNotInGroup = (groupId: string): User[] => getUsersExcept(memberIdsOf(groupId));

// An item plus the groups you share with its owner.
export type MyGroupsItemEntry = GroupItemEntry & { groups: Group[] };

// Every item owned by someone who shares at least one group with `userId`, your own items left out.
// An item shows up once, even if you share several groups with its owner.
export const getItemsInMyGroups = (userId: string): MyGroupsItemEntry[] => {
  const byItemId = new Map<string, MyGroupsItemEntry>();
  getGroupsForUser(userId).forEach(({ group }) => {
    getGroupItems(group.id)
      .filter((entry) => entry.item.ownerId !== userId)
      .forEach((entry) => {
        const existing = byItemId.get(entry.item.id);
        if (existing) existing.groups.push(group); // already listed: just add this group
        else byItemId.set(entry.item.id, { ...entry, groups: [group] });
      });
  });
  return [...byItemId.values()].sort((a, b) => a.item.name.localeCompare(b.item.name));
};

// ---------- Changing ----------

// Creates a group. The creator becomes its admin; the chosen people become members.
export const createGroup = (name: string, icon: GroupIcon, creatorId: string, memberIds: string[]): Group => {
  const group: Group = { id: newId("g"), name: name.trim(), icon, createdBy: creatorId, createdAt: today() };
  groups.push(group);
  saveTable("groups", groups);
  groupMembers.push({ groupId: group.id, userId: creatorId, role: "admin" });
  addMembers(group.id, memberIds.filter((id) => id !== creatorId));
  return group;
};

// Adds people to a group as members. People already in it are skipped.
export const addMembers = (groupId: string, userIds: string[]) => {
  const inGroup = memberIdsOf(groupId);
  userIds
    .filter((id) => !inGroup.includes(id))
    .forEach((userId) => groupMembers.push({ groupId, userId, role: "member" }));
  saveTable("groupMembers", groupMembers);
};
