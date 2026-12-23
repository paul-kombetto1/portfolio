"use client";

import type { PersoDictionary } from "@/lib/personnel-types";

// Plays once per browser session; skipped with reduced motion. Runs before paint so a repeat visit never flashes it.
const BOOT = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("pp-intro")||window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("pp-intro-seen")}else{d.classList.add("pp-intro-on");sessionStorage.setItem("pp-intro","1")}}catch(e){}})();`;

const LINES = [
  { prompt: "01", delay: 0.2, dur: 0.7 },
  { prompt: "02", delay: 1.0, dur: 0.8 },
];

export function PersoIntro({ splash, name }: { splash: PersoDictionary["splash"]; name: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <div className="pp-intro" aria-hidden="true">
        <div className="pp-intro-inner">
          {splash.sides.map((text, i) => (
            <p key={text} className="pp-intro-line" style={{ animationDelay: `${LINES[i].delay}s` }}>
              <span className="pp-intro-prompt">{LINES[i].prompt}</span>
              <span className="pp-intro-prompt">{">"}</span>
              <span
                className="pp-intro-type"
                style={
                  {
                    "--pp-n": Array.from(text).length,
                    "--pp-dur": `${LINES[i].dur}s`,
                    "--pp-delay": `${LINES[i].delay}s`,
                  } as React.CSSProperties
                }
              >
                {text}
              </span>
            </p>
          ))}
          <p className="pp-intro-name">
            {name}
            <span>.</span>
          </p>
          <div className="pp-intro-bar" />
        </div>
        <button
          type="button"
          className="pp-intro-skip"
          tabIndex={-1}
          onClick={() => document.documentElement.classList.add("pp-intro-seen")}
        >
          {splash.skip}
        </button>
      </div>
    </>
  );
}
