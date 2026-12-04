import Link from "next/link";
import { PageIntro } from "@/components/editorial";
import { CompassBrowser } from "@/components/compass-browser";
import { getExperiences } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { orderExperienceDirectory } from "@/lib/home-curation";
import { readFinderQuery } from "@/lib/experience-finder";
import { toCardExperience } from "@/lib/catalog-projections";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export async function generateMetadata({ searchParams }: Props) {
  return pageMetadata(
    "Compass",
    "Find locally rooted experiences by place, curiosity, participation and the time you have. Original guides with sources and practical ways in.",
    "/explore",
    Object.keys(await searchParams).length > 0,
  );
}
export default async function Explore({ searchParams }: Props) {
  const raw = await searchParams;
  const query = readFinderQuery((key) => raw[key]);
  const items = orderExperienceDirectory(getExperiences());
  return (
    <div className="wrap page-section compass-page">
      <PageIntro eyebrow="Find your way in" title="Compass.">
        <p>Find experiences by place, interest or time.</p>
        <p className="compass-context">
          Practical details and sources in every guide.{" "}
          <Link href="/method">How we work ↗</Link>
        </p>
      </PageIntro>
      <CompassBrowser
        initialQuery={query}
        items={items.map(toCardExperience)}
      />
    </div>
  );
}
