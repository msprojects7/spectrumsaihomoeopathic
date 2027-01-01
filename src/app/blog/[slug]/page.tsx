import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, UserCheck, Clock, ArrowRight } from "lucide-react";
import { BLOG_ARTICLES } from "@/content/blog";
import { buildMetadata } from "@/lib/metadata";
import { getArticleSchema } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { MedicalDisclaimer } from "@/components/common/MedicalDisclaimer";
import { AppointmentCTA } from "@/components/home/AppointmentCTA";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found",
      description: "Spectrum Sai Homoeo health article.",
      path: `/blog/${slug}`,
    });
  }
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    image: article.featuredImage,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = BLOG_ARTICLES.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  return (
    <>
      <JsonLd data={getArticleSchema(article)} />

      <article>
        <header className="rounded-b-[2.5rem] bg-[#DCEFE3]/55 pb-12 pt-8 sm:rounded-b-[3.5rem] sm:pb-14 sm:pt-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" },
                { name: article.title, path: `/blog/${article.slug}` },
              ]}
            />

            <span className="inline-block rounded-full bg-white px-3.5 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#102C46]">
              {article.category}
            </span>

            <h1 className="heading-section mt-4 font-serif text-[#102C46]">
              {article.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#24415c] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#4f7d58]" aria-hidden="true" />
                Published{" "}
                <time dateTime={article.publishedAt}>
                  {formatDate(article.publishedAt)}
                </time>
              </span>
              {article.updatedAt !== article.publishedAt && (
                <span>
                  Updated{" "}
                  <time dateTime={article.updatedAt}>
                    {formatDate(article.updatedAt)}
                  </time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#4f7d58]" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-[#dce7df] bg-white/80 px-4 py-3 text-xs text-[#24415c]">
              <UserCheck
                className="h-4 w-4 shrink-0 text-[#4f7d58]"
                aria-hidden="true"
              />
              <span>
                <strong>Author:</strong> {article.author} •{" "}
                <strong>Clinical Review:</strong> {article.reviewer}
              </span>
            </div>

            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2rem] border border-[#dce7df] bg-white shadow-md">
              <Image
                src={article.featuredImage}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="heading-sub font-serif text-[#102C46]">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base leading-relaxed text-[#24415c]"
                >
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 rounded-3xl border border-[#dce7df] bg-[#F4F7F4] p-6">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#24415c]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4f7d58]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="pt-4">
            <MedicalDisclaimer />
          </div>

          {related.length > 0 && (
            <section className="border-t border-[#dce7df] pt-10">
              <h2 className="font-serif text-2xl text-[#102C46]">
                Related Articles
              </h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group flex flex-col overflow-hidden rounded-3xl border border-[#dce7df] bg-[#F4F7F4] transition-colors hover:bg-[#DCEFE3]/45"
                  >
                    <div className="relative h-40 w-full">
                      <Image
                        src={rel.featuredImage}
                        alt={rel.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <span className="font-display text-xs font-semibold text-[#4f7d58]">
                        {rel.category}
                      </span>
                      <h3 className="mt-1 font-serif text-lg text-[#102C46] group-hover:text-[#4f7d58]">
                        {rel.title}
                      </h3>
                      <span className="mt-3 inline-flex items-center gap-1 font-display text-xs font-semibold text-[#102C46]">
                        Read Full Article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <AppointmentCTA />
    </>
  );
}
