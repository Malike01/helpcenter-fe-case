import { create } from "zustand";
import helpCenterData from "@/mock/helpCenterData.json";
import type {
  Category,
  HelpStore,
  EnrichedArticle,
  ArticleSummary,
  HelpCenterData,
  MergedArticle,
} from "@/types";

const data = helpCenterData as HelpCenterData;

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

/**
 * Pre-computed slug → EnrichedArticle index for O(1) lookups.
 */
const articleBySlugMap = new Map<string, EnrichedArticle>(
  initialAllArticles.map((a) => [a.slug, a]),
);

const categoryByArticleSlugMap = new Map<string, Category>();
for (const category of data.categories) {
  for (const article of category.articles) {
    categoryByArticleSlugMap.set(article.slug, category);
  }
}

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
    const { categories, allArticles } = get();

    if (!query.trim()) {
      set({
        filteredCategories: categories,
        filteredArticles: allArticles,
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

    // Filter articles for grid view — uses pre-computed allArticles instead of re-enriching
    const newFilteredArticles = allArticles.filter(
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
    const { activeArticleSlug } = get();
    if (!activeArticleSlug) return null;
    return articleBySlugMap.get(activeArticleSlug) ?? null;
  },

  getActiveCategoryArticles: (): ArticleSummary[] => {
    const { activeArticleSlug } = get();
    if (!activeArticleSlug) return [];
    return categoryByArticleSlugMap.get(activeArticleSlug)?.articles ?? [];
  },

  getActiveCategoryTitle: (): string => {
    const { activeArticleSlug } = get();
    if (!activeArticleSlug) return "";
    return categoryByArticleSlugMap.get(activeArticleSlug)?.title ?? "";
  },

  getActiveMergedArticle: (): MergedArticle | null => {
    const { activeArticleSlug, articleDetails } = get();
    if (!activeArticleSlug) return null;

    const summary = articleBySlugMap.get(activeArticleSlug);
    const detail = articleDetails[activeArticleSlug];
    if (!summary || !detail) return null;

    const category = categoryByArticleSlugMap.get(activeArticleSlug);

    return {
      id: summary.id,
      slug: summary.slug,
      title: summary.title,
      summary: summary.summary,
      categoryId: category?.id ?? "",
      categoryIcon: summary.categoryIcon,
      content: detail.content,
      images: detail.images,
      stats: summary.stats,
    };
  },
}));
