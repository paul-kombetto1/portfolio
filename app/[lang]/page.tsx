import { notFound } from "next/navigation";
import { getDictionary, isLang } from "@/lib/content";
import { HeroV2 } from "@/components/home2/HeroV2";
import { AboutV2 } from "@/components/home2/AboutV2";
import { WorkV2 } from "@/components/home2/WorkV2";
import { EngagementV2 } from "@/components/home2/EngagementV2";
import { ExpertiseV2 } from "@/components/home2/ExpertiseV2";
import { JourneyV2 } from "@/components/home2/JourneyV2";
import { ContactV2 } from "@/components/home2/ContactV2";
import { Marquee } from "@/components/home2/Marquee";

export default function HomePage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const lang = params.lang;
  const dict = getDictionary(lang);
  const { home, profile } = dict;
  const c = home.contact;

  return (
    <>
      <HeroV2 hero={home.hero} profile={profile} lang={lang} />
      <AboutV2 about={home.about} portrait={home.contact.media} />
      <WorkV2 work={home.work} lang={lang} />
      <EngagementV2 highlight={home.highlight} lang={lang} />
      <ExpertiseV2 expertise={home.expertise} />
      <JourneyV2 journey={home.journey} />
      <Marquee words={dict.footer.tagline.replace(/\.$/, "").split(" × ")} />
      <ContactV2
        form={home.contactForm}
        profile={profile}
        labels={{
          email: c.emailLabel,
          phone: c.phoneLabel,
          location: c.locationLabel,
          linkedin: c.linkedinLabel,
          resume: c.resumeLabel,
        }}
      />
    </>
  );
}
