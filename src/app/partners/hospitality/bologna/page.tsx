import Link from "next/link";
import { getExperiences } from "@/lib/data";
import { bolognaSample } from "@/lib/hospitality";
import { pageMetadata } from "@/lib/seo";
import { VisitChoices } from "@/components/visit-choices";
import { Cover } from "../../cover";

export const metadata = pageMetadata(
  "Bologna for hotel guests",
  "A sample guest guide to Bologna. Choose a lunch at the market, a visit to the music museum or a full day in the centre.",
  "/partners/hospitality/bologna",
  true,
);

export default function GuestGuide() {
  const sample = bolognaSample(getExperiences());
  return (
    <div className="wrap partner-page guest-page">
      {sample ? (
        <>
          <section className="guest-intro">
            <div>
              <p className="eyebrow">Sample guest guide / Italy</p>
              <h1>Bologna, at your pace.</h1>
              <p>
                Compare a folded piadina with a sealed crescione at the market.
                See how a violin takes shape at the music museum. Choose one
                stop or follow the full day.
              </p>
            </div>
            <Cover
              cover={sample.market}
              href={"/experiences/" + sample.market.item.slug}
              label={sample.market.item.title}
            />
          </section>
          <VisitChoices chapter={sample.chapter} guest />
          <p className="guest-foot">
            Allow extra time for the walk between stops. Check the latest hours
            before you set out.{" "}
            <Link className="text-link" href="/places/italy/bologna">
              All Bologna guides →
            </Link>
          </p>
        </>
      ) : (
        <section>
          <h1>Bologna.</h1>
          <p>
            This sample day is being reviewed.{" "}
            <Link className="text-link" href="/places">
              Explore current destinations →
            </Link>
          </p>
        </section>
      )}
      <Link href="/partners" className="text-link">
        ← For partners
      </Link>
    </div>
  );
}
