import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogLayout } from '@/components/BlogLayout';
import { CaseStudyMarkdown } from '@/components/CaseStudyMarkdown';
import { getAllBlogSlugs, getBlog } from '../../../../lib/getBlog';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

async function readArticle({ params }: Props) {
  const { slug } = await params;
  const article = getBlog(slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { meta } = await readArticle(props);
  const { title, description, image } = meta;
  return {
    metadataBase: new URL('https://www.akyampong.com'),
    title,
    description,
    openGraph: { type: 'article', title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function Page(props: Props) {
  const { meta, content } = await readArticle(props);
  return (
    <BlogLayout meta={meta}>
      <CaseStudyMarkdown content={content} />
    </BlogLayout>
  );
}
