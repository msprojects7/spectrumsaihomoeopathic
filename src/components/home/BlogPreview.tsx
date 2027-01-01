import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { BLOG_ARTICLES } from "@/content/blog";
import { formatDate } from "@/lib/utils";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PillButton } from "@/components/common/Button";

export function BlogPreview() {
  const latest = BLOG_ARTICLES.slice(0, 3);

  return (
    <section className="rounded-[2.5rem] bg-[#F4F7F4] py-16 sm:rounded-[3.25rem] sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Health Insights"
            title="Latest Guides & Articles From Our Clinic"
            description="Practical, patient-friendly articles on hair care, knee joint comfort, childhood asthma, and homeopathic consultations."
          />
          <PillButton href="/blog" variant="outline" showArrow>
            Read All Articles
          </PillButton>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {latest.map((article) => (
            <article
              key={article.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dce7df] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-20px_rgba(16,44,70,0.18)] sm:rounded-[2rem]"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative block h-44 w-full overflow-hidden bg-[#DCEFE3]/40 sm:h-52"
              >
                <Image
                  src={article.featuredImage}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-display text-[11px] font-semibold text-[#102C46]">
                  {article.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#4f677d]">
                  <Calendar className="h-3.5 w-3.5 text-[#4f7d58]" aria-hidden="true" />
                  <time dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt)}
                  </time>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="mt-3 font-serif text-xl leading-snug text-[#102C46]">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="transition-colors hover:text-[#4f7d58]"
                  >
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[#4f677d]">
                  {article.excerpt}
                </p>

                <Link
                  href={`/blog/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#102C46] transition-colors hover:text-[#4f7d58]"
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
      </div>
    </section>
  );
}
