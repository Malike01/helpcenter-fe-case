export interface ArticleStats {
  views: number;
  likes: number;
  dislikes: number;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  summary: string;
  stats: ArticleStats;
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  items: Article[];
}

export interface HelpStore {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredCategories: Category[];
  allArticles: (Article & { categoryIcon: string; categoryTitle: string })[];
  filteredArticles: (Article & {
    categoryIcon: string;
    categoryTitle: string;
  })[];
  isSearching: boolean;
  setIsSearching: (isSearching: boolean) => void;
  filterData: (query: string, categories: Category[]) => void;
}
