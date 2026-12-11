import db from "../assets/preparation.json";
import type { User } from "../types/user";
import { strings } from "../screens/strings";
import { newId } from "../utils/id";
import { loadTable, saveTable } from "./storage";

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; error: string };

export type NewUserInput = Omit<User, "id">;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// "  Anna@Mail.COM " → "anna@mail.com", so the same address always matches
const normalizeEmail = (email: string) => email.trim().toLowerCase();

// Looks like an e-mail address: something@something.something
const isValidEmail = (email: string) => EMAIL_PATTERN.test(email);

// The users, saved on the phone so new accounts are still there after a restart.
// The first time, they come from preparation.json.
export const users: User[] = loadTable("users", db.users as User[]);
const saveUsers = () => saveTable("users", users);

const findByEmail = (email: string) =>
  users.find((u) => normalizeEmail(u.email) === normalizeEmail(email));

// Gives the new user an id, saves them in the list and returns them.
const addUser = (fields: NewUserInput): User => {
  const user: User = { id: newId("u"), ...fields };
  users.push(user);
  saveUsers();
  return user;
};

export function validateLogin(email: string): LoginResult {
  const normalized = normalizeEmail(email);

  if (!normalized) {
    return { ok: false, error: strings.auth.emailMissing };
  }
  if (!isValidEmail(normalized)) {
    return { ok: false, error: strings.auth.emailInvalid };
  }

  const user = findByEmail(normalized);
  if (!user) {
    return { ok: false, error: strings.auth.noAccount };
  }

  return { ok: true, user };
}

export function registerUser(input: NewUserInput): LoginResult {
  const email = normalizeEmail(input.email);

  if (!isValidEmail(email)) {
    return { ok: false, error: strings.auth.enterValidEmail };
  }
  if (!input.name.trim()) {
    return { ok: false, error: strings.auth.nameMissing };
  }
  if (findByEmail(email)) {
    return { ok: false, error: strings.auth.emailTaken };
  }

  const user = addUser({
    email,
    name: input.name.trim(),
    address: input.address.trim(),
    phoneNumber: input.phoneNumber.trim(),
  });
  return { ok: true, user };
}

// After logging in with Facebook (or another service): the account with that e-mail,
// or a new one with the name and photo from Facebook. Phone and address can be added in Profile.
export function findOrCreateSocialUser(profile: { email: string; name: string; avatarUri?: string }): User {
  const email = normalizeEmail(profile.email);
  const existing = findByEmail(email);
  if (existing) {
    if (!existing.avatarUri && profile.avatarUri) {
      existing.avatarUri = profile.avatarUri; // use the Facebook photo if there's none yet
      saveUsers();
    }
    return existing;
  }
  return addUser({
    email,
    name: profile.name.trim(),
    address: "",
    phoneNumber: "",
    avatarUri: profile.avatarUri,
  });
}

// Checks edited profile details before saving. Returns the cleaned-up user, or an error.
export function validateProfile(updated: User): LoginResult {
  const email = normalizeEmail(updated.email);

  if (!updated.name.trim()) {
    return { ok: false, error: strings.auth.nameMissing };
  }
  if (!isValidEmail(email)) {
    return { ok: false, error: strings.auth.enterValidEmail };
  }
  // Someone else already uses this e-mail (your own e-mail is fine)
  const owner = findByEmail(email);
  if (owner && owner.id !== updated.id) {
    return { ok: false, error: strings.auth.emailTaken };
  }

  return {
    ok: true,
    user: {
      ...updated,
      email,
      name: updated.name.trim(),
      address: updated.address.trim(),
      phoneNumber: updated.phoneNumber.trim(),
    },
  };
}

// Replaces a user's saved data, e.g. after a new profile picture,
// so the change is still there after logging out and in again.
export function saveUser(updated: User) {
  const index = users.findIndex((u) => u.id === updated.id);
  if (index === -1) return;
  users[index] = updated;
  saveUsers();
}
