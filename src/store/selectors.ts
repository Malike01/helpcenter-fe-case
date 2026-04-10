import type {
  HelpStore,
  EnrichedArticle,
  ArticleSummary,
  MergedArticle,
  Category,
} from "@/types";

/**
 * Standalone selector functions for derived Zustand store data.
 */

import helpCenterData from "@/mock/helpCenterData.json";
import type { HelpCenterData } from "@/types";

const rawData = helpCenterData as HelpCenterData;

const articleBySlugMap = new Map<string, EnrichedArticle>();
const categoryByArticleSlugMap = new Map<string, Category>();

for (const category of rawData.categories) {
  for (const article of category.articles) {
    articleBySlugMap.set(article.slug, {
      ...article,
      categoryIcon: category.icon,
      categoryTitle: category.title,
    });
    categoryByArticleSlugMap.set(article.slug, category);
  }
}

// ─── Selectors ────────────────────────────────────────────────

/**
 * Returns the EnrichedArticle for the currently active slug.
 * O(1) lookup via pre-computed Map.
 */
export const selectActiveArticleSummary = (
  state: HelpStore,
): EnrichedArticle | null => {
  if (!state.activeArticleSlug) return null;
  return articleBySlugMap.get(state.activeArticleSlug) ?? null;
};

/**
 * Returns the ArticleDetail for the currently active slug.
 */
export const selectActiveArticleDetail = (state: HelpStore) => {
  if (!state.activeArticleSlug) return null;
  return state.articleDetails[state.activeArticleSlug] ?? null;
};

/**
 * Returns articles belonging to the same category as the active article.
 */
export const selectActiveCategoryArticles = (
  state: HelpStore,
): ArticleSummary[] => {
  if (!state.activeArticleSlug) return [];
  return categoryByArticleSlugMap.get(state.activeArticleSlug)?.articles ?? [];
};

/**
 * Returns the category title of the active article.
 */
export const selectActiveCategoryTitle = (state: HelpStore): string => {
  if (!state.activeArticleSlug) return "";
  return categoryByArticleSlugMap.get(state.activeArticleSlug)?.title ?? "";
};

/**
 * Returns a fully merged article (summary + details + category info)
 * for the currently active slug.
 */
export const selectMergedArticle = (state: HelpStore): MergedArticle | null => {
  if (!state.activeArticleSlug) return null;

  const summary = articleBySlugMap.get(state.activeArticleSlug);
  const detail = state.articleDetails[state.activeArticleSlug];
  if (!summary || !detail) return null;

  const category = categoryByArticleSlugMap.get(state.activeArticleSlug);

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
};
