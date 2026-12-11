import db from "../assets/preparation.json";
import type { Category, Item } from "../types/user";
import { today } from "../utils/date";
import { newId } from "../utils/id";
import { loadTable, saveTable } from "./storage";

// Most photos one item can have.
export const MAX_PHOTOS = 5;

// The items, saved on the phone so changes are still there after a restart.
// The first time, they come from preparation.json.
const items: Item[] = loadTable("items", db.items as Item[]);
const saveItems = () => saveTable("items", items);

export const getItemsByOwner = (ownerId: string) =>
  items.filter((item) => item.ownerId === ownerId);

export const getItemById = (id: string) => items.find((item) => item.id === id);

export const updateItem = (updated: Item) => {
  const index = items.findIndex((item) => item.id === updated.id);
  if (index === -1) return;
  items[index] = updated;
  saveItems();
};

export const addItem = (item: Item) => {
  items.push(item);
  saveItems();
};

// A blank item of the chosen category, used as the start of the add form.
export const createEmptyItem = (category: Category, ownerId: string): Item => {
  const base = {
    id: newId("i"),
    ownerId,
    name: "",
    imageUrls: [],
    addedAt: today()
  };
  switch (category) {
    case "book":
      return { ...base, category, details: { author: "", isbn: null } };
    case "tool":
      return { ...base, category, details: { brand: "", model: "", condition: "good" } };
    case "clothes":
      return { ...base, category, details: { brand: "", size: "", condition: "good" } };
  }
};
