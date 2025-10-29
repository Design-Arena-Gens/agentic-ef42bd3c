import { focusPalette, type Session } from "@/data/sessions";
import styles from "./SessionList.module.css";

type SessionListProps = {
  sessions: Session[];
};

export function SessionList({ sessions }: SessionListProps) {
  return (
    <section>
      <div className="section-title">Curated For You</div>
      <div className={styles.carousel}>
        {sessions.map((session) => {
          const palette = focusPalette[session.focus];
          return (
            <article
              key={session.id}
              className={styles.card}
              style={{ backgroundImage: session.gradient }}
            >
              <div className={styles.content}>
                <span
                  className={styles.badge}
                  style={{
                    background: palette.background,
                    color: palette.text,
                  }}
                >
                  {session.focus}
                </span>
                <h3>{session.title}</h3>
                <p>{session.description}</p>
              </div>
              <footer className={styles.meta}>
                <span>{session.duration}</span>
                <span>·</span>
                <span>{session.level}</span>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
