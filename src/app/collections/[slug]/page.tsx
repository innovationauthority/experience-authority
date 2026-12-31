import Link from "next/link";
import { notFound } from "next/navigation";
import {
  EmptyState,
  ExperienceCard,
  ImageCredit,
  PageIntro,
  Photo,
} from "@/components/editorial";
import { getExperiences } from "@/lib/data";
import { getEditorialPathway } from "@/lib/editorial-pathways";
import {
  pageMetadata,
  isDiscoverable,
  collectionStructuredData,
} from "@/lib/seo";
import { StructuredData } from "@/components/structured-data";
import { ShareButton } from "@/components/share-button";
import { guideMediaFor } from "@/lib/media";
import { ProgressiveGrid } from "@/components/progressive-grid";
import { collectionOpening } from "@/lib/collection-opening";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const collection = getEditorialPathway(slug);
  if (!collection) notFound();
  return pageMetadata(
    `${collection.title} | EA collection`,
    collection.promise,
    `/collections/${collection.slug}`,
    !getExperiences().some(
      (item) =>
        collection.guideSlugs.some((guideSlug) => guideSlug === item.slug) &&
        isDiscoverable(item),
    ),
  );
}
export default async function Collection({ params }: Props) {
  const { slug } = await params;
  const collection = getEditorialPathway(slug);
  if (!collection) notFound();
  const allItems = getExperiences();
  const {
    guides: items,
    opening,
    remaining,
  } = collectionOpening(collection, allItems);
  const lead = items.find(
    (item) => item.image && Boolean(guideMediaFor(item.id)),
  );
  const leadMedia = lead ? guideMediaFor(lead.id) : undefined;
  return (
    <div className="wrap page-section">
      <StructuredData
        data={collectionStructuredData(
          collection.title,
          `/collections/${collection.slug}`,
          items,
        )}
      />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/collections">Collections</Link>
        <span>/</span>
        <span>{collection.title}</span>
      </nav>
      <div className="collection-detail-hero">
        <PageIntro eyebrow="An editorial thread" title={`${collection.title}.`}>
          <p>{collection.promise}</p>
          {lead && (
            <Link
              className="text-link collection-lead-link"
              href={"/experiences/" + lead.slug}
            >
              {lead.title} ↗
            </Link>
          )}
        </PageIntro>
        {lead && leadMedia && (
          <figure className="collection-detail-cover">
            <Link
              href={`/experiences/${lead.slug}`}
              aria-label={`Open ${lead.title}`}
            >
              <Photo
                src={leadMedia.src}
                alt={leadMedia.alt}
                priority
                sizes="(max-width: 850px) 100vw, 44vw"
              />
            </Link>
            <ImageCredit media={leadMedia} />
          </figure>
        )}
      </div>
      <div className="collection-tools">
        <details className="collection-editorial-intro">
          <summary>About this collection</summary>
          <p>{collection.intro}</p>
          <p>{collection.visitorUse}</p>
          <p>{collection.returnAndShare}</p>
        </details>
        <ShareButton
          title={collection.title}
          text={collection.promise}
          url={`https://experienceauthority.com/collections/${collection.slug}`}
          label="Share this collection"
        />
      </div>
      {items.length ? (
        <ProgressiveGrid
          initialCount={6}
          step={6}
          heading="Experiences in this collection"
          surface={`collection-${collection.slug}`}
        >
          {[...opening, ...remaining]
            .filter((item) => item.id !== lead?.id)
            .map((item, index) => (
              <ExperienceCard key={item.id} item={item} index={index} />
            ))}
        </ProgressiveGrid>
      ) : (
        <EmptyState>
          <p>
            The pathway will appear after its first experiences have been
            reviewed.
          </p>
        </EmptyState>
      )}
    </div>
  );
}
