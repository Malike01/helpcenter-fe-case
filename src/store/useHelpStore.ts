import { create } from "zustand";
import helpCenterData from "@/mock/helpCenterData.json";
import type {
  Category,
  HelpStore,
  EnrichedArticle,
  ArticleSummary,
  HelpCenterData,
} from "@/types";

const data = helpCenterData as HelpCenterData;

/**
 * This allows the homepage grid to display articles in a flat list.
 */
const enrichArticles = (categories: Category[]): EnrichedArticle[] => {
  return categories.flatMap((category) =>
    category.articles.map((article) => ({
      ...article,
      categoryIcon: category.icon,
      categoryTitle: category.title,
    })),
  );
};

const initialAllArticles = enrichArticles(data.categories);

export const useHelpStore = create<HelpStore>((set, get) => ({
  // Data
  categories: data.categories,
  articleDetails: data.articleDetails,

  // Search
  searchQuery: "",
  filteredCategories: data.categories,
  allArticles: initialAllArticles,
  filteredArticles: initialAllArticles,
  isSearching: false,

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setIsSearching: (isSearching: boolean) => set({ isSearching }),

  filterData: (query: string) => {
    const { categories } = get();

    if (!query.trim()) {
      set({
        filteredCategories: categories,
        filteredArticles: enrichArticles(categories),
        isSearching: false,
      });
      return;
    }

    const lowerQuery = query.toLowerCase();

    // Filter categories: keep category if its title matches OR any of its articles match
    const newFilteredCategories = categories.reduce<Category[]>(
      (acc, category) => {
        const categoryMatches = category.title
          .toLowerCase()
          .includes(lowerQuery);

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
    const allEnriched = enrichArticles(categories);
    const newFilteredArticles = allEnriched.filter(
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

  // Article detail view
  activeArticleSlug: null,

  setActiveArticleSlug: (slug: string | null) => {
    set({ activeArticleSlug: slug });
  },

  getActiveArticleDetail: () => {
    const { activeArticleSlug, articleDetails } = get();
    if (!activeArticleSlug) return null;
    return articleDetails[activeArticleSlug] ?? null;
  },

  getActiveArticleSummary: () => {
    const { activeArticleSlug, allArticles } = get();
    if (!activeArticleSlug) return null;
    return (
      allArticles.find((article) => article.slug === activeArticleSlug) ?? null
    );
  },

  getActiveCategoryArticles: (): ArticleSummary[] => {
    const { activeArticleSlug, categories } = get();
    if (!activeArticleSlug) return [];

    const category = categories.find((c) =>
      c.articles.some((a) => a.slug === activeArticleSlug),
    );
    return category?.articles ?? [];
  },

  getActiveCategoryTitle: (): string => {
    const { activeArticleSlug, categories } = get();
    if (!activeArticleSlug) return "";

    const category = categories.find((c) =>
      c.articles.some((a) => a.slug === activeArticleSlug),
    );
    return category?.title ?? "";
  },

  submitFeedback: (slug: string, isPositive: boolean) => {
    const { articleDetails } = get();
    const detail = articleDetails[slug];
    if (!detail) return;

    set({
      articleDetails: {
        ...articleDetails,
        [slug]: {
          ...detail,
          stats: {
            ...detail.stats,
            likes: isPositive ? detail.stats.likes + 1 : detail.stats.likes,
            dislikes: isPositive
              ? detail.stats.dislikes
              : detail.stats.dislikes + 1,
          },
        },
      },
    });
  },
}));
