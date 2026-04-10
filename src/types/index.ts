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

export interface HelpStore {
  categories: Category[];
  articleDetails: ArticleDetailMap;

  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredCategories: Category[];
  allArticles: EnrichedArticle[];
  filteredArticles: EnrichedArticle[];
  isSearching: boolean;
  setIsSearching: (isSearching: boolean) => void;
  filterData: (query: string) => void;

  activeArticleSlug: string | null;
  setActiveArticleSlug: (slug: string | null) => void;
  getActiveArticleDetail: () => ArticleDetail | null;
  getActiveArticleSummary: () => EnrichedArticle | null;
  getActiveCategoryArticles: () => ArticleSummary[];
  getActiveCategoryTitle: () => string;
  getActiveMergedArticle: () => MergedArticle | null;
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
