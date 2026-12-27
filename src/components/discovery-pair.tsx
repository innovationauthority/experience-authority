import Link from "next/link";
import type { Pair } from "@/lib/discovery-pairs";
import { Photo, ImageCredit } from "./editorial";
import { guideMediaFor } from "@/lib/media";
import { SaveJourney } from "./save-journey";
export function DiscoveryPair({
  pair,
  exclude,
}: {
  pair: Pair;
  exclude?: string;
}) {
  return (
    <section
      className={"section ea-duet" + (exclude ? " duet-next" : "")}
      aria-label={"Two experiences in " + pair.city}
    >
      <div className="duet-heading">
        <p className="eyebrow">
          {exclude ? "Stay in" : "Two sides of"} {pair.city}
        </p>
        <h2>{pair.line}</h2>
      </div>
      <div className="duet-photos">
        {pair.stops
          .filter((s) => s.id !== exclude)
          .map((s) => {
            const media = guideMediaFor(s.id);
            return (
              <article key={s.id}>
                <Link href={"/experiences/" + s.slug}>
                  <div className="duet-frame">
                    <Photo
                      src={s.image!}
                      alt={s.imageAlt}
                      sizes={
                        exclude
                          ? "(max-width:760px) 100vw, 50vw"
                          : "(max-width:760px) 48vw, 33vw"
                      }
                    />
                  </div>
                  <h3>{s.title}</h3>
                </Link>
                {media && <ImageCredit preview media={media} />}
              </article>
            );
          })}
      </div>
      <SaveJourney
        secondDay={pair.secondDay}
        ids={pair.stops.map((s) => s.id)}
      />
    </section>
  );
}
