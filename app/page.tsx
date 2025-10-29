import { StatusBar } from "@/components/StatusBar";
import { GreetingHeader } from "@/components/GreetingHeader";
import { AffirmationCard } from "@/components/AffirmationCard";
import { SessionList } from "@/components/SessionList";
import { BreathingTimer } from "@/components/BreathingTimer";
import { ProgressSummary } from "@/components/ProgressSummary";
import { MoodTracker } from "@/components/MoodTracker";
import { SoundscapeSelector } from "@/components/SoundscapeSelector";
import { BottomNav } from "@/components/BottomNav";
import { affirmations, focusTheme } from "@/data/affirmations";
import { sessions } from "@/data/sessions";

export default function Home() {
  const today = new Date();
  const focusAffirmation = affirmations[today.getDate() % affirmations.length];

  return (
    <main className="ios-safe-bottom">
      <StatusBar />
      <div style={containerStyles.content}>
        <GreetingHeader
          name="Ariana"
          streak={12}
          message="Cultivate a gentle evening reset"
        />
        <AffirmationCard affirmation={focusAffirmation} focus={focusTheme} />
        <SessionList sessions={sessions} />
        <BreathingTimer />
        <ProgressSummary />
        <MoodTracker />
        <SoundscapeSelector />
      </div>
      <BottomNav />
    </main>
  );
}

const containerStyles = {
  content: {
    display: "grid",
    gap: "1.4rem",
    paddingBottom: "2.4rem",
  },
} as const;
