import { create } from "zustand";
import helpCenterData from "@/mock/helpCenterData.json";
import type {
  Category,
  HelpStore,
  EnrichedArticle,
  HelpCenterData,
} from "@/types";

const data = helpCenterData as HelpCenterData;

/**
 * Enriches flat articles with their parent category metadata.
 */
const enrichArticles = (categories: Category[]): EnrichedArticle[] =>
  categories.flatMap((category) =>
    category.articles.map((article) => ({
      ...article,
      categoryIcon: category.icon,
      categoryTitle: category.title,
    })),
  );

const initialAllArticles = enrichArticles(data.categories);

/**
 * Cache for filterData to prevent redundant computations
 * on identical queries.
 */
let lastFilterQuery = "";
let lastFilteredCategories: Category[] = data.categories;
let lastFilteredArticles: EnrichedArticle[] = initialAllArticles;

export const useHelpStore = create<HelpStore>((set, get) => ({
  // ─── Static Data ───────────────────────────────────────────
  categories: data.categories,
  articleDetails: data.articleDetails,

  // ─── Search State ──────────────────────────────────────────
  searchQuery: "",
  filteredCategories: data.categories,
  allArticles: initialAllArticles,
  filteredArticles: initialAllArticles,
  isSearching: false,

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setIsSearching: (isSearching: boolean) => set({ isSearching }),

  /**
   * Filters categories and articles by query string.
   * Uses a query-level cache to skip computation when the same query is applied.
   * Pre-computes lowercased query once instead of per-item.
   */
  filterData: (query: string) => {
    const trimmedQuery = query.trim();

    // Cache hit — skip computation entirely
    if (trimmedQuery === lastFilterQuery) {
      set({
        filteredCategories: lastFilteredCategories,
        filteredArticles: lastFilteredArticles,
        isSearching: false,
      });
      return;
    }

    const { categories, allArticles } = get();

    if (!trimmedQuery) {
      lastFilterQuery = "";
      lastFilteredCategories = categories;
      lastFilteredArticles = allArticles;

      set({
        filteredCategories: categories,
        filteredArticles: allArticles,
        isSearching: false,
      });
      return;
    }

    const lowerQuery = trimmedQuery.toLowerCase();

    // Filter categories: keep category if its title matches OR any of its articles match
    const newFilteredCategories = categories.reduce<Category[]>(
      (acc, category) => {
        const categoryTitleLower = category.title.toLowerCase();
        const categoryMatches = categoryTitleLower.includes(lowerQuery);

        const matchingArticles = category.articles.filter(
          (article) =>
            article.title.toLowerCase().includes(lowerQuery) ||
            article.summary.toLowerCase().includes(lowerQuery),
        );

        if (categoryMatches || matchingArticles.length > 0) {
          acc.push({
            ...category,
            articles:
              matchingArticles.length > 0
                ? matchingArticles
                : category.articles,
          });
        }
        return acc;
      },
      [],
    );

    // Filter articles for grid view
    const newFilteredArticles = allArticles.filter(
      (article) =>
        article.title.toLowerCase().includes(lowerQuery) ||
        article.summary.toLowerCase().includes(lowerQuery) ||
        article.categoryTitle.toLowerCase().includes(lowerQuery),
    );

    // Update cache
    lastFilterQuery = trimmedQuery;
    lastFilteredCategories = newFilteredCategories;
    lastFilteredArticles = newFilteredArticles;

    set({
      filteredCategories: newFilteredCategories,
      filteredArticles: newFilteredArticles,
      isSearching: false,
    });
  },

  // ─── Navigation State ──────────────────────────────────────
  activeArticleSlug: null,

  setActiveArticleSlug: (slug: string | null) => {
    set({ activeArticleSlug: slug });
  },
}));
