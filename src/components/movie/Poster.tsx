import { cn } from "@/lib/cn";

export function Poster({ title, tone, className }: { title: string; tone: string; className?: string }) {
  return (
    <div className={cn("poster-grain flex aspect-[2/3] items-end rounded-3xl bg-gradient-to-br p-5 shadow-premium", tone, className)}>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">Cineva Original</p>
        <h3 className="text-2xl font-extrabold leading-tight text-white">{title}</h3>
      </div>
    </div>
  );
}
