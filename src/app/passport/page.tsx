import { PageIntro } from "@/components/editorial";
import { currentDiscovery } from "@/lib/daily-discovery";
import { getExperiences } from "@/lib/data";
import { toCardExperience } from "@/lib/catalog-projections";
import { PassportView } from "@/components/passport-view";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "My Passport",
  "Keep guides in this browser, compare up to three and plan a day.",
  "/passport",
  true,
);
export default async function Passport({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  const pick = currentDiscovery(getExperiences());
  const view = [
    "all",
    "saved",
    "want-to",
    "experienced",
    "return-to",
    "compare",
    "plan",
  ].includes(params.view || "")
    ? params.view!
    : "all";
  return (
    <div className="wrap page-section index-edition passport-page">
      <PageIntro eyebrow="Saved in this browser" title="My Passport">
        <p>Compare up to three guides, then choose what goes into your day.</p>
      </PageIntro>
      <PassportView view={view} pick={pick && toCardExperience(pick.item)} />
    </div>
  );
}
