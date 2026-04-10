export interface ArticleStats {
  views: number;
  likes: number;
  dislikes: number;
}

export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  summary: string;
  stats?: ArticleStats;
}

export interface ArticleDetail {
  content: string;
  images: string[];
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  articles: ArticleSummary[];
}

export interface EnrichedArticle extends ArticleSummary {
  categoryIcon: string;
  categoryTitle: string;
}

export type ArticleDetailMap = Record<string, ArticleDetail>;

export interface HelpCenterData {
  categories: Category[];
  articleDetails: ArticleDetailMap;
}

/**
 * Zustand store contract.
 * Contains only state fields and setter actions — no getter methods.
 * Derived data is accessed via standalone selector functions (see store/selectors.ts).
 */
export interface HelpStore {
  // Static data
  categories: Category[];
  articleDetails: ArticleDetailMap;

  // Search state
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredCategories: Category[];
  allArticles: EnrichedArticle[];
  filteredArticles: EnrichedArticle[];
  isSearching: boolean;
  setIsSearching: (isSearching: boolean) => void;
  filterData: (query: string) => void;

  // Navigation state
  activeArticleSlug: string | null;
  setActiveArticleSlug: (slug: string | null) => void;
}

export type MergedArticle = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  categoryId: string;
  content: string;
  images: string[];
  stats?: ArticleSummary["stats"];
  categoryIcon: string;
};
