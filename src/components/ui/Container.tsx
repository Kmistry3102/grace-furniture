import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl px-4 min-[1800px]:max-w-[100rem] sm:px-6 lg:px-8",
        className,
      )}
      {...props}
    />
  );
}
