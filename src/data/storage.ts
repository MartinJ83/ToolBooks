import Storage from "expo-sqlite/kv-store";
import type { Database } from "../types/user";

// Saves the app's data on the phone (expo-sqlite), so it's still there after a restart.
// Each list ("table") is stored as JSON under its own key, e.g. "data:items".
// The first time, nothing is saved yet, so the list starts from preparation.json.

type Table = keyof Database;

const keyFor = (table: Table) => `data:${table}`;

// Raise this number every time you change preparation.json. On the next start the saved data
// is thrown away and the new test data is used (otherwise the phone keeps the old saved copy).
const SEED_VERSION = "2";
const VERSION_KEY = "data:version";

// The saved list, or a copy of `seed` (from preparation.json) if nothing is saved yet.
export const loadTable = <T extends Table>(table: T, seed: Database[T]): Database[T] => {
  try {
    const saved = Storage.getItemSync(keyFor(table));
    if (saved) return JSON.parse(saved);
  } catch {
    // storage not working or broken data: start from the test data instead
  }
  return [...seed] as Database[T];
};

// Call after every change to a list, e.g. a new item or an approved request.
export const saveTable = <T extends Table>(table: T, rows: Database[T]) => {
  try {
    Storage.setItemSync(keyFor(table), JSON.stringify(rows));
  } catch {
    // not saved: the change still works until the app restarts
  }
};

// Forget everything saved, so the next start uses preparation.json again (handy when testing).
export const clearSavedData = () => {
  const tables: Table[] = ["users", "items", "loans", "loanRequests", "groups", "groupMembers"];
  tables.forEach((table) => {
    try {
      Storage.removeItemSync(keyFor(table));
    } catch {
      // nothing to do
    }
  });
};

// Runs once, when this file is first imported (before any list is loaded).
try {
  if (Storage.getItemSync(VERSION_KEY) !== SEED_VERSION) {
    clearSavedData();
    Storage.setItemSync(VERSION_KEY, SEED_VERSION);
  }
} catch {
  // storage not working: loadTable falls back to preparation.json anyway
}
