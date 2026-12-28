"use client";

import Image from "next/image";
import { useState } from "react";
import { BUILT_FOR } from "@/lib/data";

export default function WorkedWith() {
  const [paused, setPaused] = useState(false);
  const toggleLabel = paused ? "Play logo animation" : "Pause logo animation";

  return (
    <section className="partners wrap" aria-labelledby="partners-title">
      <div className="partners-heading">
        <h2 id="partners-title">Worked with</h2>
        <button type="button" aria-label={toggleLabel} title={toggleLabel} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2 14 8 4 14Z" : "M3.5 2h3v12h-3zM9.5 2h3v12h-3z"} />
          </svg>
        </button>
      </div>
      <div className="partners-track" data-paused={paused}>
        {/* The second list takes over exactly when the first moves out of view. */}
        {[false, true].map((copy) => (
          <ul key={copy ? "copy" : "original"} aria-hidden={copy}>
            {BUILT_FOR.map(({ name, logo }) => (
              <li key={name}>
                <Image src={logo} alt="" width={36} height={36} loading="eager" />
                <span>{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
