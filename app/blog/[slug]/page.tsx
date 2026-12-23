import { notFound } from "next/navigation";
import { getPostBySlug, getAllSlugs, getRelatedPosts, getPostsBySlugs } from "@/lib/blog";
import { formatDate } from "@/lib/utils";
import ReadingProgress from "@/components/ReadingProgress";
import ShareButtons from "@/components/ShareButtons";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeHighlight from "rehype-highlight";

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags.join(", "),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ["/og-image.png"],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = post.related?.length
    ? await getPostsBySlugs(post.related.filter((slug) => slug !== post.slug))
    : await getRelatedPosts(post.slug, post.tags);
  const currentUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://yumngauhar.fyi'}/blog/${post.slug}`;

  const mdxComponents = {
    // You can add custom components here if needed for MDX
  };

  return (
    <article className="min-h-screen pt-32 pb-20">
      <ReadingProgress />

      {/* Header */}
      <header className="px-4 mb-16 max-w-4xl mx-auto">
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black bg-primary pixel-corners"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-2xl md:text-3xl lg:text-4xl font-mono font-bold leading-tight tracking-tight text-gray-900 dark:text-white mb-6">
          {post.title}
        </h1>

        <p className="text-lg md:text-xl leading-relaxed text-gray-600 dark:text-gray-300 mb-8 border-l-4 border-primary pl-4">
          {post.excerpt}
        </p>

        {post.coverImage && (
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full rounded-xl border border-border-light dark:border-border-dark mb-8"
          />
        )}

        <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-dashed border-border-light dark:border-border-dark">
          <div className="flex items-center gap-6 font-mono text-sm text-gray-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readingTime} min read</span>
          </div>

          <ShareButtons title={post.title} url={currentUrl} />
        </div>
      </header>

      {/* Content */}
      <section className="px-4 mb-20">
        <div className="container mx-auto max-w-4xl glass-panel p-8 rounded-xl pixel-corners">
          <div className="prose prose-base dark:prose-invert max-w-none prose-h1:hidden prose-headings:font-grotesk prose-headings:font-bold prose-headings:tracking-tight prose-p:leading-relaxed prose-li:leading-relaxed prose-a:text-primary hover:prose-a:text-yellow-400 prose-code:font-mono prose-code:bg-gray-800 prose-code:text-pink-400 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5 prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:border prose-pre:border-gray-700 prose-pre:rounded-xl prose-pre:shadow-sm">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  rehypePlugins: [[rehypeHighlight, { ignoreMissing: true }]],
                },
              }}
            />
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-12 px-4 border-t border-border-light dark:border-border-dark">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold font-grotesk tracking-tight text-foreground mb-8">
              Related Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedPosts.map((relatedPost) => (
                <a
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="block p-6 bg-surface-light dark:bg-surface-dark border p-1 pixel-corners transition-all hover:-translate-y-1 hover:shadow-pixel dark:hover:shadow-pixel border-border-light dark:border-border-dark"
                >
                  <div className="p-4">
                    <h3 className="text-lg md:text-xl font-semibold font-mono leading-snug tracking-tight text-gray-900 dark:text-white mb-3">
                      {relatedPost.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-gray-600 dark:text-gray-300 line-clamp-3 mb-4">
                      {relatedPost.excerpt}
                    </p>
                    <div className="text-xs font-mono text-gray-500 dark:text-gray-400 tracking-wide">
                      {formatDate(relatedPost.date)}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: post.date,
            author: {
              "@type": "Person",
              name: "Yumn Gauhar",
            },
            keywords: post.tags.join(", "),
          }),
        }}
      />
    </article>
  );
}
