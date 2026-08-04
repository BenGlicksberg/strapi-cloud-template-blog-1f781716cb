import { cn } from "@/lib/utils";
import { HTMLProps } from "react";

export function Input({
  className,
  ...rest
}: { className?: string } & HTMLProps<HTMLInputElement>) {
  return (
    <input
      type="text"
      className={cn(
        "border-b border-current/50 py-4 leading-none w-full outline-none focus:border-current",
        className
      )}
      {...rest}
    />
  );
}
