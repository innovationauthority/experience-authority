import { SharedPlan } from "@/components/shared-plan";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Shared plan",
  "See the experiences someone shared with you and save a copy to your EA Passport.",
  "/plan/shared",
  true,
);

export default function SharedPlanPage() {
  return (
    <div className="wrap page-section shared-plan">
      <h1>A plan shared with you</h1>
      <SharedPlan />
    </div>
  );
}
