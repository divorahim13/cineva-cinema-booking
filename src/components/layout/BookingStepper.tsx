import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

const steps = ["Film", "Jadwal", "Kursi", "Pembayaran", "Tiket"];

export function BookingStepper({ active }: { active: number }) {
  return (
    <div className="rounded-3xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const completed = index < active;
          const isActive = index === active;
          return (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid h-9 w-9 place-items-center rounded-full border text-sm font-bold",
                    completed && "border-gold bg-gold text-bg",
                    isActive && "border-gold bg-gold/15 text-gold",
                    !completed && !isActive && "border-border bg-elevated text-muted"
                  )}
                >
                  {completed ? <Check size={16} /> : index + 1}
                </span>
                <span className={cn("text-sm font-bold", isActive ? "text-text" : "text-muted")}>{step}</span>
              </div>
              {index < steps.length - 1 && <div className={cn("mx-5 h-px flex-1", completed ? "bg-gold" : "bg-border")} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
