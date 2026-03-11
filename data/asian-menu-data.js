import { menuSections } from "@/data/menu-data";

// Full menu content extracted from asian_menu.html.
export const asianMenuSections = menuSections.map((section) => ({
  ...section,
  items: section.items.map((item) => ({
    ...item,
    description: [...item.description],
  })),
}));
