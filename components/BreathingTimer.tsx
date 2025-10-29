"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./BreathingTimer.module.css";

const PHASES = [
  { label: "Inhale", duration: 4000 },
  { label: "Hold", duration: 2000 },
  { label: "Exhale", duration: 4000 },
  { label: "Hold", duration: 2000 },
] as const;

const BREATH_COLORS = {
  Inhale: "#74d7ff",
  Hold: "#a695ff",
  Exhale: "#7cfac3",
} as const;

const TOTAL_DURATION = PHASES.reduce((acc, phase) => acc + phase.duration, 0);

export function BreathingTimer() {
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const startRef = useRef<number | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsedRef = useRef(0);

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    startRef.current = performance.now() - elapsedRef.current;
    intervalRef.current = setInterval(() => {
      if (startRef.current == null) return;
      const diff = performance.now() - startRef.current;
      const loopTime = diff % TOTAL_DURATION;
      setElapsed(loopTime);
      elapsedRef.current = loopTime;
      const loops = Math.floor(diff / TOTAL_DURATION);
      setCycleCount((prev) => (prev === loops ? prev : loops));
      const nextIndex = findPhaseIndex(loopTime);
      setPhaseIndex((current) => (current === nextIndex ? current : nextIndex));
    }, 100);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isActive]);

  const progress = useMemo(() => elapsed / TOTAL_DURATION, [elapsed]);
  const currentPhase = PHASES[phaseIndex] ?? PHASES[0];
  const phaseProgress = useMemo(() => {
    const current = PHASES[phaseIndex] ?? PHASES[0];
    const phaseStart = PHASES.slice(0, phaseIndex).reduce(
      (acc, phase) => acc + phase.duration,
      0,
    );
    const currentTime = Math.max(elapsed - phaseStart, 0);
    return Math.min(currentTime / current.duration, 1);
  }, [elapsed, phaseIndex]);

  return (
    <section className="glass" aria-label="Breathing exercise">
      <div className={styles.wrapper}>
        <h2>Rhythmic Breath</h2>
        <p className={styles.caption}>Box breathing · 4-2-4-2 cadence</p>
        <div className={styles.visual}>
          <div
            className={styles.ring}
            style={{
              background: `conic-gradient(${BREATH_COLORS[currentPhase.label]} ${
                phaseProgress * 360
              }deg, rgba(255,255,255,0.5) ${phaseProgress * 360}deg)`
            }}
          >
            <div className={styles.core}>
              <span className={styles.phase}>{currentPhase.label}</span>
              <span className={styles.timer}>{formatCountdown(currentPhase.duration, phaseProgress)}</span>
              <span className={styles.cycles}>{cycleCount} completed</span>
            </div>
          </div>
        </div>
        <div className={styles.controls}>
          <button
            className={styles.primary}
            onClick={() => {
              setIsActive((prev) => !prev);
            }}
          >
            {isActive ? "Pause" : "Begin"}
          </button>
          <button
            className={styles.secondary}
            onClick={() => {
              setIsActive(false);
              setElapsed(0);
              elapsedRef.current = 0;
              setPhaseIndex(0);
              setCycleCount(0);
              startRef.current = null;
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  );
}

function formatCountdown(total: number, progress: number) {
  const remaining = Math.max(total - total * progress, 0);
  return `${Math.ceil(remaining / 1000)}s`;
}

function findPhaseIndex(loopTime: number) {
  let accumulated = 0;
  for (let index = 0; index < PHASES.length; index += 1) {
    const phase = PHASES[index];
    accumulated += phase.duration;
    if (loopTime < accumulated) {
      return index;
    }
  }
  return 0;
}
