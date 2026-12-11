import type { Item } from "../types/user";
import { strings } from "../screens/strings";

// The short description shown under an item's name, depending on its category.
export const getSubtitle = (item: Item) => {
  switch (item.category) {
    case "book":
      return item.details.author;
    case "tool":
      return `${item.details.brand} ${item.details.model}`;
    case "clothes":
      return [
        `${strings.editItem.brand}: ${item.details.brand}`,
        `${strings.editItem.size}: ${item.details.size}`,
        `${strings.editItem.condition}: ${item.details.condition}`,
      ].join("\n");
  }
};
