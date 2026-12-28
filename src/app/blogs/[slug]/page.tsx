import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetailHero from "@/components/blogs/BlogDetailHero";
import BlogArticleBody from "@/components/blogs/BlogArticleBody";
import RelatedArticlesSection from "@/components/blogs/RelatedArticlesSection";
import ImmediateRecoveryBanner from "@/components/home/ImmediateRecoveryBanner";
import {
  getBlogArticleBySlug,
  getHydratedBlogArticles,
  getRelatedBlogArticles,
} from "@/data/blogData";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getHydratedBlogArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | Wick Recovery",
      description: "The requested recovery guide could not be found.",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${article.title} | Wick Recovery Blog`,
    description: article.excerpt,
  };
}

async function BlogDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedBlogArticles(article, 3);

  return (
    <main>
      <BlogDetailHero article={article} />
      <BlogArticleBody article={article} />
      <RelatedArticlesSection articles={related} />
      <ImmediateRecoveryBanner />
    </main>
  );
}

export default function BlogDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full bg-[#070709]" aria-busy="true" />
      }
    >
      <BlogDetailContent params={params} />
    </Suspense>
  );
}