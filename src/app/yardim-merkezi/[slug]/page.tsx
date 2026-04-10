import { getArticleBySlug } from "@/lib/data";
import { ArticleDetailView } from "@/components/features/ArticleDetailView";
import { notFound } from "next/navigation";

export default async function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const slug = params.slug;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return notFound();
  }

  return <ArticleDetailView article={article} />;
}
