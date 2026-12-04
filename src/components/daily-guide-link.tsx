"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { trackEaEvent } from "@/lib/analytics";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  guideSlug: string;
  entry: "photograph" | "guide_link";
};

export function DailyGuideLink({ guideSlug, entry, ...props }: Props) {
  return (
    <Link
      {...props}
      href={`/experiences/${guideSlug}`}
      onClick={() =>
        trackEaEvent("daily_open_guide", { guide_slug: guideSlug, entry })
      }
    />
  );
}
