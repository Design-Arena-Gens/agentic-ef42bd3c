"use client";

import { useEffect, useState } from "react";
import styles from "./StatusBar.module.css";

const BATTERY_LEVEL = 0.74;

export function StatusBar() {
  const [time, setTime] = useState<string>(() => formatTime(new Date()));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(formatTime(new Date()));
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  const batteryPercent = Math.round(BATTERY_LEVEL * 100);

  return (
    <div className={`${styles.statusBar} ios-safe-top`}>
      <span aria-label="current time" className={styles.time}>
        {time}
      </span>
      <div className={styles.indicators} aria-label="device indicators">
        <span className={styles.signal} aria-hidden />
        <span className={styles.wifi} aria-hidden />
        <span className={styles.battery} aria-hidden>
          <span className={styles.batteryLevel} style={{ width: `${batteryPercent}%` }} />
        </span>
        <span className="sr-only">Battery {batteryPercent}%</span>
      </div>
    </div>
  );
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}
