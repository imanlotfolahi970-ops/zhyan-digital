"use client";

import { cn, toPersianDigits } from "@/lib/utils";
import { useCountdown } from "@/lib/hooks";

function Unit({ value, label, tone }: { value: number; label: string; tone?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className={cn(
          "min-w-[2.4rem] rounded-lg border px-1.5 py-1 text-center font-mono text-lg font-bold tabular-nums leading-none md:text-xl",
          tone
            ? "border-deal/40 bg-deal/15 text-deal"
            : "border-line bg-elevated text-ink",
        )}
      >
        {toPersianDigits(String(value).padStart(2, "0"))}
      </span>
      <span className="text-[10px] font-medium text-muted">{label}</span>
    </div>
  );
}

interface CountdownTimerProps {
  target: Date | null;
  labels?: { hours: string; minutes: string; seconds: string; days?: string };
  tone?: boolean;
  className?: string;
}

export function CountdownTimer({
  target,
  labels = { hours: "ساعت", minutes: "دقیقه", seconds: "ثانیه" },
  tone = true,
  className,
}: CountdownTimerProps) {
  const { days, hours, minutes, seconds, done } = useCountdown(target);

  if (!target) {
    return (
      <div className={cn("flex items-center gap-1.5", className)} aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-9 w-11 animate-pulse rounded-lg border border-line bg-elevated/60"
          />
        ))}
      </div>
    );
  }

  if (done) {
    return (
      <span className={cn("text-sm font-bold text-muted", className)}>
        پایان یافته
      </span>
    );
  }

  return (
    <div className={cn("flex items-center gap-1.5", className)} dir="ltr">
      {days > 0 && <Unit value={days} label="روز" tone={tone} />}
      <Unit value={hours} label={labels.hours} tone={tone} />
      <span className="pb-3 font-bold text-muted">:</span>
      <Unit value={minutes} label={labels.minutes} tone={tone} />
      <span className="pb-3 font-bold text-muted">:</span>
      <Unit value={seconds} label={labels.seconds} tone={tone} />
    </div>
  );
}
