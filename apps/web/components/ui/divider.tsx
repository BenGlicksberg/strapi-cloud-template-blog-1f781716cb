import { cn } from "@/lib/utils";

export function Divider({ className }: { className?: string }) {
  return (
    <div className={cn("h-[1px] w-full bg-current opacity-50", className)} />
  );
}
