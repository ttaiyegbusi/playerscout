export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-surface rounded-[16px] rounded-bl-md px-4 py-3 flex items-center gap-1">
        <Dot delay="0ms" />
        <Dot delay="160ms" />
        <Dot delay="320ms" />
      </div>
    </div>
  );
}

function Dot({ delay }: { delay: string }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 rounded-full bg-muted"
      style={{
        animation: "playscout-pulse 1.2s ease-in-out infinite",
        animationDelay: delay,
      }}
    />
  );
}
