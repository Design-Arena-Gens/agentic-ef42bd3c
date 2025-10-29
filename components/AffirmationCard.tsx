import type { CSSProperties } from "react";

type AffirmationCardProps = {
  affirmation: string;
  focus: string;
};

export function AffirmationCard({ affirmation, focus }: AffirmationCardProps) {
  return (
    <section
      className="glass"
      style={{
        padding: "1.5rem",
        display: "grid",
        gap: "0.75rem",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 100%)",
      }}
    >
      <p
        style={{
          margin: 0,
          textTransform: "uppercase",
          letterSpacing: "1.2px",
          fontSize: "0.75rem",
          color: "var(--accent)",
          fontWeight: 600,
        }}
      >
        Today&apos;s Focus · {focus}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: "1.25rem",
          lineHeight: 1.5,
          fontWeight: 600,
        }}
      >
        {affirmation}
      </p>
      <div style={quoteStyles.footer}>
        <span style={quoteStyles.pill}>Breathe in calm</span>
        <span style={quoteStyles.pill}>Exhale doubt</span>
      </div>
    </section>
  );
}

const quoteStyles: Record<string, CSSProperties> = {
  footer: {
    display: "flex",
    gap: "0.5rem",
    flexWrap: "wrap",
  },
  pill: {
    padding: "0.35rem 0.9rem",
    borderRadius: "999px",
    fontSize: "0.75rem",
    background: "var(--accent-soft)",
    color: "var(--accent)",
    fontWeight: 600,
  },
};
