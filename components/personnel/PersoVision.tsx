import type { PersoDictionary } from "@/lib/personnel-types";
import { Accent } from "./Accent";

export function PersoVision({ vision }: { vision: PersoDictionary["vision"] }) {
  return (
    <section id="vision" className="pp-section pp-dark pp-grid">
      <div className="pp-wrap text-center">
        <p className="pp-eyebrow" data-reveal>
          {vision.eyebrow}
        </p>
        <h2 className="pp-vision-title mx-auto mt-6 max-w-5xl" data-reveal>
          <Accent text={vision.title} />
        </h2>
        <p className="pp-lede mx-auto mt-8 max-w-2xl" data-reveal>
          {vision.text}
        </p>
      </div>
    </section>
  );
}
