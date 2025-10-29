import type { CSSProperties } from "react";

type GreetingHeaderProps = {
  name: string;
  streak: number;
  message: string;
};

export function GreetingHeader({ name, streak, message }: GreetingHeaderProps) {
  return (
    <header style={styles.wrapper} aria-label="Daily greeting">
      <div>
        <p style={styles.subtitle}>Welcome back, {name}</p>
        <h1 style={styles.title}>{message}</h1>
      </div>
      <div style={styles.streak} aria-label={`Meditation streak ${streak} days`}>
        <span style={styles.streakNumber}>{streak}</span>
        <span style={styles.streakLabel}>day streak</span>
      </div>
    </header>
  );
}

const styles: Record<string, CSSProperties> = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
    padding: "1.1rem 1.25rem",
    borderRadius: "24px",
    background: "var(--glass-bg)",
    backdropFilter: "blur(18px)",
    border: "1px solid var(--glass-border)",
    boxShadow: "0 20px 40px rgba(41, 74, 112, 0.08)",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.95rem",
    color: "var(--text-secondary)",
  },
  title: {
    margin: "0.25rem 0 0",
    fontSize: "1.55rem",
    fontWeight: 700,
    lineHeight: 1.3,
    color: "var(--text-primary)",
  },
  streak: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "0.4rem 0.6rem",
    borderRadius: "18px",
    background: "linear-gradient(160deg, #ffffff 0%, rgba(255,255,255,0.65) 100%)",
    border: "1px solid rgba(255,255,255,0.6)",
    minWidth: "72px",
  },
  streakNumber: {
    fontSize: "1.35rem",
    fontWeight: 700,
    color: "var(--accent)",
    marginBottom: "0.1rem",
  },
  streakLabel: {
    fontSize: "0.7rem",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    color: "var(--text-secondary)",
  },
};
