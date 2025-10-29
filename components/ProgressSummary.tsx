import type { CSSProperties } from "react";

const weeklyMinutes = [12, 18, 22, 16, 28, 24, 15];

export function ProgressSummary() {
  const total = weeklyMinutes.reduce((sum, minutes) => sum + minutes, 0);
  const goal = 120;
  const progress = Math.min(total / goal, 1);

  return (
    <section className="glass" style={styles.wrapper} aria-label="Weekly progress">
      <header style={styles.header}>
        <div>
          <p style={styles.subtitle}>Weekly Focus</p>
          <h2 style={styles.title}>You've meditated {total} minutes</h2>
        </div>
        <div style={styles.gauge}>
          <svg width={110} height={110} viewBox="0 0 120 120" role="img" aria-label={`Weekly goal ${Math.round(progress * 100)} percent`}>
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="rgba(91,107,255,0.15)"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="60"
              cy="60"
              r="50"
              stroke="url(#progressGradient)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${Math.PI * 100}`}
              strokeDashoffset={`${Math.PI * 100 * (1 - progress)}`}
              transform="rotate(-90 60 60)"
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#5b6bff" />
                <stop offset="100%" stopColor="#a68bff" />
              </linearGradient>
            </defs>
            <text x="50%" y="50%" textAnchor="middle" dy="8" style={{ fontSize: "20px", fontWeight: 600, fill: "#5b6bff" }}>
              {Math.round(progress * 100)}%
            </text>
          </svg>
        </div>
      </header>
      <div style={styles.chart}>
        {weeklyMinutes.map((minutes, idx) => (
          <div key={idx} style={styles.barWrapper}>
            <div style={{ ...styles.bar, height: `${(minutes / 30) * 100}%` }} />
            <span style={styles.dayLabel}>{DAY_LABELS[idx]}</span>
          </div>
        ))}
      </div>
      <footer style={styles.footer}>
        <span>
          Goal {goal} min · <strong>{goal - total} min</strong> remaining
        </span>
        <button style={styles.action}>View analytics</button>
      </footer>
    </section>
  );
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const styles: Record<string, CSSProperties> = {
  wrapper: {
    padding: "1.5rem",
    display: "grid",
    gap: "1.4rem",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1.2rem",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.8rem",
    textTransform: "uppercase",
    letterSpacing: "1.1px",
    color: "var(--text-secondary)",
  },
  title: {
    margin: "0.3rem 0 0",
    fontSize: "1.25rem",
    fontWeight: 600,
  },
  gauge: {
    background: "rgba(255, 255, 255, 0.55)",
    padding: "0.8rem",
    borderRadius: "20px",
    border: "1px solid rgba(255, 255, 255, 0.6)",
  },
  chart: {
    display: "grid",
    gridTemplateColumns: "repeat(7, minmax(0, 1fr))",
    gap: "0.75rem",
    alignItems: "end",
  },
  barWrapper: {
    display: "grid",
    gridTemplateRows: "minmax(0, 1fr) auto",
    gap: "0.45rem",
    justifyItems: "center",
  },
  bar: {
    width: "100%",
    borderRadius: "12px",
    background: "linear-gradient(180deg, rgba(91, 107, 255, 0.85), rgba(91, 107, 255, 0.3))",
    minHeight: "30px",
  },
  dayLabel: {
    fontSize: "0.75rem",
    color: "var(--text-secondary)",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: "0.85rem",
    color: "var(--text-secondary)",
  },
  action: {
    borderRadius: "999px",
    padding: "0.45rem 0.95rem",
    background: "var(--accent-soft)",
    color: "var(--accent)",
    fontWeight: 600,
  },
};
