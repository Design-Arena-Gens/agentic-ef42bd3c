"use client";

import { useId, useMemo, useState } from "react";
import styles from "./MoodTracker.module.css";

const MOODS = ["Centered", "Balanced", "Stirred", "Foggy", "Energized"] as const;

export function MoodTracker() {
  const sliderId = useId();
  const [sliderValue, setSliderValue] = useState(0);

  const mood = useMemo(() => MOODS[Math.round(sliderValue / 25)] ?? MOODS[0], [sliderValue]);

  return (
    <section className="glass" aria-label="Mood check-in">
      <div className={styles.wrapper}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Mood check-in</p>
            <h2 className={styles.title}>How are you arriving?</h2>
          </div>
          <span className={styles.badge}>{mood}</span>
        </header>
        <div className={styles.sliderWrap}>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderValue}
            onChange={(event) => setSliderValue(Number(event.target.value))}
            className={styles.slider}
            id={sliderId}
            aria-label="Mood intensity"
          />
          <div className={styles.sliderFill} style={{ width: `${sliderValue}%` }} />
          <div className={styles.sliderHandle} style={{ left: `${sliderValue}%` }} />
        </div>
        <p className={styles.prompt}>
          {MOOD_PROMPTS[mood]}
        </p>
      </div>
    </section>
  );
}

const MOOD_PROMPTS: Record<(typeof MOODS)[number], string> = {
  Centered: "Stay with the sense of ease you feel. Elongate your exhale to deepen it.",
  Balanced: "You're grounded. Scan through the body and soften any residual tension.",
  Stirred: "Notice the waves. Breathe into the chest and let emotions move through you.",
  Foggy: "Invite clarity with gentle breath. Try lengthening your inhale by one count.",
  Energized: "Channel this spark. Use alternate-nostril breathing to focus the mind.",
};
