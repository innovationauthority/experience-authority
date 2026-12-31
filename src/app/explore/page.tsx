import { compassPreview } from "@/lib/compass-preview";
import { readFinderQuery } from "@/lib/experience-finder";
import Link from "next/link";
import { Suspense } from "react";
import { CompassBrowser } from "@/components/compass-browser";
import { getExperiences } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { orderExperienceDirectory } from "@/lib/home-curation";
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
  const params = await searchParams;
  const query = readFinderQuery((key) =>
    Array.isArray(params[key]) ? params[key][0] : params[key],
  );
  const items = orderExperienceDirectory(getExperiences());
  return (
    <div className="wrap compass-page">
      <header className="compass-title">
        <h1>Compass</h1>
        <Link className="text-link" href="/collections">
          Collections ↗
        </Link>
      </header>
      <Suspense
        fallback={
          <p className="opening-workspace" role="status">
            Loading experiences…
          </p>
        }
      >
        <CompassBrowser
          {...compassPreview(items.map(toCardExperience), query)}
        />
      </Suspense>
    </div>
  );
}
