export type BuduguMood = "happy" | "thinking" | "calm";

export const MOODS: { id: BuduguMood; label: string }[] = [
  { id: "happy", label: "Happy Indigo" },
  { id: "thinking", label: "Thinking Amber" },
  { id: "calm", label: "Calm Emerald" },
];

/** Glossy robot-orb Budugu. Scales with its container (set width/height via className). */
export function BuduguFace({
  className = "size-14",
  mood = "happy",
  thinking = false,
}: {
  className?: string;
  mood?: BuduguMood;
  thinking?: boolean;
}) {
  return (
    <span data-mood={mood} className={`budugu-orb relative inline-grid place-items-center ${thinking ? "budugu-thinking" : ""} ${className}`} aria-hidden="true">
      <span className="budugu-aura absolute inset-0 rounded-full opacity-50 blur-md" />
      <span className="budugu-body relative flex size-[88%] flex-col items-center justify-center overflow-hidden rounded-full border border-white/30 shadow-xl">
        <span className="absolute top-[3%] left-1/2 h-[24%] w-[62%] -translate-x-1/2 rounded-full bg-white/30 blur-[1px]" />
        <span className="budugu-glow mb-[3%] size-[10%] rounded-full" />
        <span className="relative flex h-[42%] w-[70%] flex-col items-center justify-center rounded-[40%] border border-white/15 bg-budugu-visor shadow-inner">
          <span className="flex h-[45%] w-full items-center justify-center gap-[16%]">
            <span className="budugu-eye budugu-glow h-full w-[18%] rounded-full" />
            <span className="budugu-eye budugu-glow h-full w-[18%] rounded-full" />
          </span>
          <span className="budugu-mouth mt-[6%] h-[12%] w-[22%] rounded-full border-b-2" />
        </span>
      </span>
    </span>
  );
}
