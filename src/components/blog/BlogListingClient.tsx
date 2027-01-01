"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Calendar, ArrowRight } from "lucide-react";
import { BlogArticle } from "@/types";
import { formatDate, cn } from "@/lib/utils";

export function BlogListingClient({ articles }: { articles: BlogArticle[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ["All", ...unique];
  }, [articles]);

  const filtered = useMemo(() => {
    return articles.filter((article) => {
      const matchesCat =
        selectedCategory === "All" || article.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Search & Category Filter */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:gap-2 md:overflow-visible md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-display text-[11px] font-semibold transition-colors sm:px-4 sm:py-2 sm:text-sm",
                selectedCategory === cat
                  ? "bg-[#102C46] text-white"
                  : "border border-[#dce7df] bg-[#F4F7F4] text-[#24415c] hover:bg-[#DCEFE3]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full shrink-0 md:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4f677d]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-full border border-[#dce7df] bg-[#F4F7F4] py-2 pl-9 pr-4 text-xs text-[#102C46] placeholder:text-[#4f677d] focus:border-[#102C46] focus:bg-white focus:outline-none sm:py-2.5 sm:pl-10 sm:text-sm"
          />
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#dce7df] bg-[#F4F7F4] p-10 text-center">
          <p className="font-serif text-xl text-[#102C46]">
            No articles matched your search.
          </p>
          <p className="mt-1 text-sm text-[#4f677d]">
            Try clearing your search term or selecting &ldquo;All&rdquo;
            categories.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-20px_rgba(16,44,70,0.16)] sm:rounded-[2rem]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative block h-40 w-full overflow-hidden bg-[#F4F7F4] sm:h-52"
              >
                <Image
                  src={article.featuredImage}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-semibold text-[#102C46]">
                  {article.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-4 sm:p-6">
                <div className="flex items-center gap-2 text-[11px] text-[#4f677d] sm:text-xs">
                  <Calendar
                    className="h-3.5 w-3.5 text-[#4f7d58]"
                    aria-hidden="true"
                  />
                  <time dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt)}
                  </time>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-lg leading-snug text-[#102C46] sm:mt-3 sm:text-xl">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="hover:text-[#4f7d58]"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-[#4f677d] sm:mt-2.5 sm:text-sm">
                  {article.excerpt}
                </p>

                <Link
                  href={`/blog/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#102C46] hover:text-[#4f7d58]"
                >
                  <span>
                    Read Full Article
                    <span className="sr-only">: {article.title}</span>
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
