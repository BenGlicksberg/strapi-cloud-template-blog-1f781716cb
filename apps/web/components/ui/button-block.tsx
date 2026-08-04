import { ArrowDown } from "@/components/icons/arrow-down";
import { cn } from "@/lib/utils";
import Link, { LinkProps } from "next/link";
import { ReactNode } from "react";

export function ButtonBlock({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & LinkProps) {
  return (
    <Link
      {...rest}
      className={cn(
        "flex items-center py-4.5 px-3 border border-foreground-light rounded-sm justify-between leading-[1] font-medium",
        className
      )}
    >
      {children}
      <ArrowDown className="w-6 h-6" />
    </Link>
  );
}
