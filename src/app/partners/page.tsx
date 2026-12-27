import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getExperiences } from "@/lib/data";
import { bolognaSample } from "@/lib/hospitality";
import { publisher } from "@/lib/publisher";
import { pageMetadata } from "@/lib/seo";
import { Cover } from "./cover";

export const metadata = pageMetadata(
  "For partners",
  "Independent city guides and day plans for hotels, travel brands, membership programmes and publishers.",
  "/partners",
);

const offers = [
  [
    "Hotels",
    "Send guests a local guide with their arrival email or leave a QR code in the room. One link opens the day’s choices on their phone.",
  ],
  [
    "Travel & transport",
    "Give passengers a reason to look forward to the journey. Pair the destination in their booking with an experience worth planning ahead for.",
  ],
  [
    "Member programmes",
    "Offer members a short selection for a weekend away, with practical details they can check before they travel.",
  ],
  [
    "Publishers",
    "Commission a local story or discuss a licence for an existing guide. We agree the channels, languages and image rights separately.",
  ],
];
const example = "/partners/hospitality/bologna";
export default function Partners() {
  const sample = bolognaSample(getExperiences());
  return (
    <div className="wrap partner-page">
      <section className="partner-intro">
        <div>
          <p className="eyebrow">For partners</p>
          <h1>Give your guests a day to remember.</h1>
          <p>
            We turn local discoveries into plans your guests can use, from a
            free hour before check-in to a whole day in the city.
          </p>
          {sample && (
            <Link className="button button-dark" href={example}>
              Try the Bologna guest guide{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          )}
          <a className="text-link" href="#enquiries">
            Discuss a project ↓
          </a>
        </div>
        {sample && (
          <Cover
            cover={sample.music}
            href={example}
            label="Open the Bologna guest guide"
          />
        )}
      </section>
      <section className="partner-offers" aria-label="Ways to work with us">
        {offers.map(([name, text]) => (
          <article key={name}>
            <h2>{name}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>
      <section className="partner-contact" id="enquiries">
        <div>
          <h2>Which city do you have in mind?</h2>
          <p>
            Start with one city, one guest link and a printable QR code. We
            agree the language, distribution channels, image permissions and
            review dates before launch. Tell us where guests will find the
            guide.
          </p>
          <a
            className="text-link"
            href={
              "mailto:" +
              publisher.email +
              "?subject=Experience%20Authority%20partnership"
            }
          >
            {publisher.email} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div>
          <h3>Editorial independence</h3>
          <p>
            Partners can commission a guide. Our editors choose the experiences.
            We label paid work and never sell inclusion or rankings.
          </p>
          <Link href="/transparency" className="text-link">
            How we work ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
