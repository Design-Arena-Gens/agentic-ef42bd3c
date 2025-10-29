"use client";

import { useState } from "react";
import styles from "./SoundscapeSelector.module.css";

const SOUNDSCAPES = [
  { id: "rain", label: "Velvet Rain", emoji: "🌧️", description: "soft rhythm" },
  { id: "forest", label: "Evergreen", emoji: "🌲", description: "forest hush" },
  { id: "ocean", label: "Tidal Slow", emoji: "🌊", description: "ocean pulse" },
];

export function SoundscapeSelector() {
  const [current, setCurrent] = useState<string>(SOUNDSCAPES[0].id);

  return (
    <section className="glass" aria-label="Ambient sound selector">
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <h2>Ambient sound</h2>
          <span className={styles.description}>Layer gentle soundscapes with your breath</span>
        </header>
        <div className={styles.list}>
          {SOUNDSCAPES.map((sound) => (
            <button
              key={sound.id}
              className={`${styles.card} ${current === sound.id ? styles.active : ""}`}
              onClick={() => setCurrent(sound.id)}
              aria-pressed={current === sound.id}
            >
              <span className={styles.emoji} aria-hidden>
                {sound.emoji}
              </span>
              <div>
                <strong>{sound.label}</strong>
                <p>{sound.description}</p>
              </div>
            </button>
          ))}
        </div>
        <footer className={styles.footer}>
          <span>Output · {(current === "rain" && "soft shower") || (current === "forest" && "night chorus") || "ebb tide"}</span>
          <button className={styles.secondary}>Adjust mix</button>
        </footer>
      </div>
    </section>
  );
}
