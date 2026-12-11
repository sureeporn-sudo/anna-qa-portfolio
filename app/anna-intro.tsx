"use client";

import { useEffect, useRef } from "react";
import { startLivingPortrait } from "./living-portrait";
import { portraitMarkup } from "./portrait-markup";

export function AnnaIntro({ homePath, onEnter }: { homePath: string; onEnter: (target?: "about") => void }) {
  const intro = useRef<HTMLElement>(null);

  useEffect(() => {
    if (intro.current) return startLivingPortrait(intro.current);
  }, []);

  return (
    <main className="anna-entry" ref={intro}>
      <header className="anna-entry-header">
        <a className="logo" href={homePath} aria-label="Anna home">A<span>✦</span></a>
        <nav aria-label="Introduction">
          <button type="button" onClick={() => onEnter("about")}>About Me</button>
        </nav>
      </header>
      <section className="anna-entry-stage" aria-labelledby="anna-entry-title">
        <h1 id="anna-entry-title">Hi, I’m <em>Anna.</em></h1>
        <div className="anna-entry-portrait" dangerouslySetInnerHTML={{ __html: portraitMarkup }} />
      </section>
      <div className="anna-entry-footer">
        <p><strong>Creative Web · Quality Assurance</strong><span>Thoughtful ideas. Beautifully tested.</span></p>
        <button className="anna-entry-button" type="button" onClick={() => onEnter()}>Enter Portfolio</button>
      </div>
    </main>
  );
}
