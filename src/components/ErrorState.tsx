import { HiExclamationCircle, HiRefresh } from "react-icons/hi";

export function ErrorState({
  title = "We couldn't load this content",
  message = "Our kitchen is having trouble reaching the menu right now. Please try again in a moment.",
  onRetry,
  tone = "light",
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`mx-auto flex max-w-md flex-col items-center rounded-3xl p-8 text-center ${
        dark ? "glass-dark text-white" : "bg-card text-secondary shadow-soft"
      }`}
    >
      <span
        className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${
          dark ? "bg-white/10 text-accent" : "bg-primary/10 text-primary"
        }`}
      >
        <HiExclamationCircle />
      </span>
      <h3 className="mt-5 font-display text-xl">{title}</h3>
      <p className={`mt-2 text-sm ${dark ? "text-white/70" : "text-muted-foreground"}`}>
        {message}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-glow"
        >
          <HiRefresh /> Try again
        </button>
      )}
    </div>
  );
}
