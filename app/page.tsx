import PlannerBoot from "@/components/PlannerBoot";
import { plannerMarkup } from "@/components/plannerMarkup";

export default function Home() {
  return (
    <>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: plannerMarkup }} />
      <PlannerBoot />
    </>
  );
}
