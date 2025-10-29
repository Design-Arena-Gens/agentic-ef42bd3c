"use client";

import { useState } from "react";
import styles from "./BottomNav.module.css";
import { FiHome, FiCompass, FiMoon, FiUser } from "react-icons/fi";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: FiHome },
  { id: "discover", label: "Discover", icon: FiCompass },
  { id: "sleep", label: "Sleep", icon: FiMoon },
  { id: "profile", label: "Profile", icon: FiUser },
];

export function BottomNav() {
  const [active, setActive] = useState("home");

  return (
    <nav className={styles.nav} aria-label="Primary">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`${styles.button} ${isActive ? styles.active : ""}`}
            aria-pressed={isActive}
          >
            <Icon aria-hidden size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
