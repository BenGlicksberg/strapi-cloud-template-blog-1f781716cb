import { ArrowRight } from "@/components/icons/arrow-right";
import { ReactNode } from "react";

export function Button({ children }: { children: ReactNode }) {
  return (
    <button className="cursor-pointer text-center bg-white text-primary-dark flex py-3 pl-4 pr-3 leading-[1.2] rounded-sm items-center justify-between gap-6">
      {children}
      <ArrowRight />
    </button>
  );
}
