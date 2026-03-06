import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex w-full rounded-md border border-[#DDD4C7] bg-white px-4 py-2 text-sm text-[#1E2430] outline-none transition placeholder:text-[#8B8F97] focus-visible:ring-2 focus-visible:ring-[#B89A63]/40",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
