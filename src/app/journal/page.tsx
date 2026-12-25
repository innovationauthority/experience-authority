import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { ImageCredit, PageIntro, Photo } from "@/components/editorial";
import { getExperiences } from "@/lib/data";
import { getJournalArchive } from "@/lib/journal-archive";
import { getJournalArticles } from "@/lib/journal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Journal",
  "Practical ideas for choosing fewer experiences, entering them well and building a journey that leaves room for place.",
  "/journal",
);

const displayDate = (value: string) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value + "T00:00:00Z"));

export default function JournalPage() {
  const articles = getJournalArticles(getExperiences());
  const archive = getJournalArchive(articles);

  return (
    <div className="journal-page page-section">
      <header className="wrap journal-index-header">
        <PageIntro eyebrow="EA Journal" title="Good reasons to go.">
          <p>
            City combinations, remarkable meals and ideas worth making time for.
            Read the story, explore the experiences and build your own version.
          </p>
        </PageIntro>
      </header>

      {articles.length > 0 && (
        <section className="wrap" aria-labelledby="journal-stories">
          <div className="journal-index-rule">
            <h2 id="journal-stories">Fresh perspectives. Practical ways in.</h2>
            <span>
              {articles.length} {articles.length === 1 ? "article" : "articles"}
            </span>
          </div>
          <div className="journal-grid">
            {articles.map((article, index) => (
              <article
                className={
                  "journal-card" + (index === 0 ? " journal-card-featured" : "")
                }
                key={article.slug}
              >
                <div className="journal-card-media">
                  <Link
                    className="journal-card-photo"
                    href={"/journal/" + article.slug}
                    aria-label={"Read " + article.title}
                  >
                    <Photo
                      src={article.media.src}
                      alt={article.media.alt}
                      priority={index === 0}
                      sizes={
                        index === 0
                          ? "(max-width: 760px) 100vw, 66vw"
                          : "(max-width: 760px) 100vw, 33vw"
                      }
                    />
                  </Link>
                  <ImageCredit preview media={article.media} />
                  <span className="journal-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="journal-card-copy">
                  <p className="journal-card-meta">
                    <span>{article.eyebrow}</span>
                    <span>{article.readingMinutes} min read</span>
                  </p>
                  <h2>
                    <Link href={"/journal/" + article.slug}>
                      {article.title}
                      <ArrowUpRight size={22} aria-hidden="true" />
                    </Link>
                  </h2>
                  <p>{article.summary}</p>
                  <footer>
                    <time dateTime={article.publishedOn}>
                      {displayDate(article.publishedOn)}
                    </time>
                    <span>{article.guides.length} guide examples</span>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {archive.length > 0 && (
        <section
          className="wrap journal-archive"
          aria-labelledby="journal-archive-heading"
        >
          <h2 id="journal-archive-heading">From the archive</h2>
          <p>
            Short reads from earlier stories while we check the practical
            details.
          </p>
          <ul>
            {archive.map(({ slug, title, publishedOn }) => (
              <li key={slug}>
                <Link href={"/journal/" + slug}>
                  <span>{title}</span>
                  <time dateTime={publishedOn}>{displayDate(publishedOn)}</time>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {articles.length > 0 && (
        <aside className="wrap journal-index-note">
          <BookOpen size={25} strokeWidth={1.4} aria-hidden="true" />
          <p>
            Open a guide in any full article to check how to visit and see the
            original sources.
          </p>
        </aside>
      )}
      <aside className="journal-index-close">
        <div className="wrap">
          <p className="eyebrow">Keep looking</p>
          <h2>Ideas become useful when they meet a real place.</h2>
          <Link className="button button-paper" href="/explore">
            Open Compass <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
