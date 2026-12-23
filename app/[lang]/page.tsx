import { notFound } from "next/navigation";
import { getPersoDictionary, isPersoLang } from "@/lib/personnel-content";
import { PersoHero } from "@/components/personnel/PersoHero";
import { PersoStory } from "@/components/personnel/PersoStory";
import { PersoSides } from "@/components/personnel/PersoSides";
import { PersoLeadership } from "@/components/personnel/PersoLeadership";
import { PersoEvents } from "@/components/personnel/PersoEvents";
import { PersoAwards } from "@/components/personnel/PersoAwards";
import { PersoBeliefs } from "@/components/personnel/PersoBeliefs";
import { PersoVision } from "@/components/personnel/PersoVision";
import { PersoContact } from "@/components/personnel/PersoContact";

export default function HomePage({ params }: { params: { lang: string } }) {
  if (!isPersoLang(params.lang)) notFound();
  const d = getPersoDictionary(params.lang);
  return (
    <>
      <PersoHero hero={d.hero} sides={d.splash.sides} />
      <PersoStory story={d.story} />
      <PersoSides sides={d.sides} />
      <PersoLeadership leadership={d.leadership} />
      <PersoEvents events={d.events} />
      <PersoAwards awards={d.awards} />
      <PersoBeliefs beliefs={d.beliefs} />
      <PersoVision vision={d.vision} />
      <PersoContact contact={d.contact} />
    </>
  );
}
