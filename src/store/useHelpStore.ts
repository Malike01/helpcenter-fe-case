import { create } from "zustand";
import { CATEGORIES } from "@/mock/mockData";
import { Category, HelpStore, Article } from "@/types";

// Flatten articles to be easily accessible for grid
const getAllArticles = (categories: Category[]) => {
  return categories.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      categoryIcon: category.icon,
      categoryTitle: category.title,
    })),
  );
};

const initialAllArticles = getAllArticles(CATEGORIES);

export const useHelpStore = create<HelpStore>((set) => ({
  searchQuery: "",
  filteredCategories: CATEGORIES,
  allArticles: initialAllArticles,
  filteredArticles: initialAllArticles,
  isSearching: false,

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setIsSearching: (isSearching: boolean) => set({ isSearching }),

  filterData: (query: string, categories: Category[]) => {
    if (!query.trim()) {
      set({
        filteredCategories: categories,
        filteredArticles: getAllArticles(categories),
        isSearching: false,
      });
      return;
    }

    const lowerQuery = query.toLowerCase();

    // Filter categories: keep category if its title matches OR any of its items match
    const newFilteredCategories = categories.reduce<Category[]>(
      (acc, category) => {
        const categoryMatches = category.title
          .toLowerCase()
          .includes(lowerQuery);

        const matchingItems = category.items.filter(
          (item) =>
            item.title.toLowerCase().includes(lowerQuery) ||
            item.summary.toLowerCase().includes(lowerQuery),
        );

        if (categoryMatches || matchingItems.length > 0) {
          acc.push({
            ...category,
            items: matchingItems.length > 0 ? matchingItems : category.items,
          });
        }
        return acc;
      },
      [],
    );

    // Filter articles for grid: match article title or content OR category title
    const allExpectedArticles = getAllArticles(categories);
    const newFilteredArticles = allExpectedArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(lowerQuery) ||
        article.summary.toLowerCase().includes(lowerQuery) ||
        article.categoryTitle.toLowerCase().includes(lowerQuery),
    );

    set({
      filteredCategories: newFilteredCategories,
      filteredArticles: newFilteredArticles,
      isSearching: false,
    });
  },
}));
