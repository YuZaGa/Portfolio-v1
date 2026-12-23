import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import BlogCard from "@/components/BlogCard";
import { getHomeFeaturedPosts } from "@/lib/blog";
import Link from "next/link";

export default async function Home() {
  const featuredPosts = await getHomeFeaturedPosts();

  return (
    <main className="min-h-screen">
      <Hero />
      <Experience />
      <Skills />
      <Projects featured />

      <section className="py-20 px-4 max-w-4xl mx-auto border-t border-border-light dark:border-border-dark">
        <div className="mb-12 border-b border-border-light dark:border-border-dark pb-4 flex items-baseline justify-between">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-gray-900 dark:text-white">
            Featured Modules
          </h2>
          <Link href="/blog" className="text-sm font-mono text-primary hover:text-yellow-400 transition-colors uppercase tracking-wider font-bold">
            View All {">"}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredPosts.slice(0, 4).map((post) => (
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
      </section>
    </main>
  );
}
