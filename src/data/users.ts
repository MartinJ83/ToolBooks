import type { User } from "../types/user";
import { users } from "./auth";

// Finds a user by id, or undefined if that user no longer exists.
export const findUser = (id: string) => users.find((u) => u.id === id);

// Everyone except the given ids, by name. E.g. people who could be added to a group.
export const getUsersExcept = (ids: string[]): User[] =>
  users.filter((u) => !ids.includes(u.id)).sort((a, b) => a.name.localeCompare(b.name));
