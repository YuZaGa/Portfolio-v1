import BlogCard from "@/components/BlogCard";
import { getPosts, getAllTags } from "@/lib/blog";
import Link from "next/link";

export const metadata = {
  title: "Blog | Yumn Gauhar",
  description: "Thoughts, tutorials, and insights on backend engineering, software architecture, and building scalable systems.",
  openGraph: {
    title: "Blog | Yumn Gauhar",
    description: "Thoughts, tutorials, and insights on backend engineering, software architecture, and building scalable systems.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yumn Gauhar's Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Yumn Gauhar",
    description: "Thoughts, tutorials, and insights on backend engineering, software architecture, and building scalable systems.",
    images: ["/og-image.png"],
  },
};

interface BlogPageProps {
  searchParams: Promise<{ q?: string; tag?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { q: searchQuery, tag: selectedTag } = await searchParams;
  const allPosts = await getPosts();
  const allTags = await getAllTags();

  // Filter posts by tag if specified
  const filteredByTag = selectedTag
    ? allPosts.filter((post) => post.tags.includes(selectedTag))
    : allPosts;

  // Filter posts by search query if specified
  const filteredPosts = searchQuery
    ? filteredByTag.filter((post) =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    : filteredByTag;

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-5xl w-[calc(100%-2rem)] mx-auto">

        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            The <span className="text-primary">Source</span> Code
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 font-mono max-w-2xl">
            {"// Thoughts, tutorials, and insights on backend engineering, software architecture, and building scalable systems."}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass-panel rounded-xl p-6 mb-16 relative">
          <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-[10px] font-mono text-gray-500 uppercase rounded-full">
            sys.filter()
          </div>

          <form action="/blog" method="get" className="mb-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-primary font-bold">{">"}</span>
              </div>
              <input
                type="text"
                name="q"
                placeholder="Search queries..."
                defaultValue={searchQuery || ""}
                className="w-full pl-8 pr-4 py-4 bg-white/50 dark:bg-black/50 border border-border-light dark:border-border-dark rounded-md text-gray-900 dark:text-white font-mono placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary transition-colors pixel-corners"
              />
              <div className="absolute inset-y-0 right-0 py-2 pr-2">
                <button type="submit" className="h-full px-4 bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 font-bold font-mono text-sm uppercase rounded hover:text-primary transition-colors border-2 border-transparent hover:border-border-light dark:hover:border-border-dark">
                  Enter
                </button>
              </div>
            </div>
          </form>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-mono text-gray-500 mr-2 uppercase">Tags:</span>
            <Link
              href="/blog"
              className={`px-3 py-1 text-xs font-bold uppercase transition-colors border-2 rounded ${!selectedTag ? "bg-primary text-black border-yellow-600" : "bg-transparent text-gray-600 dark:text-gray-400 border-transparent hover:border-gray-300 dark:hover:border-gray-700"
                }`}
            >
              * (All)
            </Link>
            {allTags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className={`px-3 py-1 text-xs font-bold uppercase transition-colors border-2 ${selectedTag === tag ? "bg-primary text-black border-yellow-600 pixel-corners" : "bg-transparent text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800 hover:border-primary dark:hover:border-primary hover:text-primary dark:hover:text-primary rounded"
                  }`}
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-border-light dark:bg-border-dark"></div>
          <span className="text-sm font-mono text-gray-500 bg-background px-4 py-1 rounded-full border border-border-light dark:border-border-dark">
            {filteredPosts.length} matches found
          </span>
          <div className="h-px flex-1 bg-border-light dark:bg-border-dark"></div>
        </div>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <BlogCard
                  key={post.slug}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  summary={post.summary}
                  date={post.date}
                  tags={post.tags}
                  readingTime={post.readingTime}
                  featured={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <BlogCard
                key={post.slug}
                title={post.title}
                slug={post.slug}
                excerpt={post.excerpt}
                date={post.date}
                tags={post.tags}
                readingTime={post.readingTime}
                featured={false}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
