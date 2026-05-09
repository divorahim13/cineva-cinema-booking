import { cn } from "@/lib/cn";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "gold" | "success" | "warning" | "error";
  className?: string;
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold",
        variant === "default" && "border-border bg-elevated text-muted",
        variant === "gold" && "border-gold/40 bg-gold/12 text-gold",
        variant === "success" && "border-success/30 bg-success/12 text-success",
        variant === "warning" && "border-warning/30 bg-warning/12 text-warning",
        variant === "error" && "border-danger/30 bg-danger/12 text-danger",
        className
      )}
    >
      {children}
    </span>
  );
}
