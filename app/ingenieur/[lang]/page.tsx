import { notFound } from "next/navigation";
import { getEngDictionary, isEngLang } from "@/lib/eng-content";
import { HeroSection } from "@/components/ingenieur/HeroSection";
import { FeaturedSection } from "@/components/ingenieur/FeaturedSection";
import { ProjectExplorer } from "@/components/ingenieur/ProjectExplorer";
import { SkillsSection } from "@/components/ingenieur/SkillsSection";
import { ExperienceSection } from "@/components/ingenieur/ExperienceSection";
import { EducationSection } from "@/components/ingenieur/EducationSection";
import { AwardsSection } from "@/components/ingenieur/AwardsSection";
import { ContactSection } from "@/components/ingenieur/ContactSection";

export default function IngenieurHomePage({ params }: { params: { lang: string } }) {
  if (!isEngLang(params.lang)) notFound();
  const dict = getEngDictionary(params.lang);

  return (
    <>
      <HeroSection lang={params.lang} hero={dict.hero} />
      <FeaturedSection lang={params.lang} featured={dict.featured} projects={dict.projects} />
      <ProjectExplorer lang={params.lang} projects={dict.projects} />
      <SkillsSection skills={dict.skills} />
      <ExperienceSection experience={dict.experience} placeholderText={dict.projects.sheet.placeholder} />
      <EducationSection education={dict.education} placeholderText={dict.projects.sheet.placeholder} />
      <AwardsSection awards={dict.awards} placeholderText={dict.projects.sheet.placeholder} />
      <ContactSection contact={dict.contact} />
    </>
  );
}
