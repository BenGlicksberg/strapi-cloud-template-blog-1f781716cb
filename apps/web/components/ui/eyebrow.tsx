import { Divider } from "@/components/ui/divider";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="md:text-lg text-muted flex flex-col gap-2">
      <Divider />
      <div>{children}</div>
    </div>
  );
}
