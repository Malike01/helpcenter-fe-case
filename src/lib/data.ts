import data from "@/mock/helpCenterData.json";
import { Category, ArticleSummary, ArticleDetail } from "@/types";

/**
 * Returns all categories along with their basic article summaries.
 */
export async function getCategories(): Promise<Category[]> {
  // Simulating an async database call
  return data.categories as Category[];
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

/**
 * Finds an article by slug. Fetches the heavy details from articleDetails
 * and matches the stats from the categories array.
 */
export async function getArticleBySlug(
  slug: string,
): Promise<MergedArticle | null> {
  const detailsMap: Record<string, ArticleDetail> = data.articleDetails;
  const details = detailsMap[slug];

  if (!details) {
    return null;
  }

  let summary: ArticleSummary | null = null;
  let categoryId: string = "";
  let categoryTitle: string = "";
  let categoryIcon: string = "";

  for (const category of data.categories) {
    const found = category.articles.find((a) => a.slug === slug);
    if (found) {
      summary = found as ArticleSummary;
      categoryId = category.id;
      categoryTitle = category.title;
      categoryIcon = category.icon;
      break;
    }
  }

  if (!summary) {
    return null;
  }

  return {
    id: summary.id,
    slug: summary.slug,
    title: summary.title,
    summary: summary.summary,
    categoryId,
    categoryIcon,
    content: details.content,
    images: details.images,
    stats: summary.stats,
  };
}
