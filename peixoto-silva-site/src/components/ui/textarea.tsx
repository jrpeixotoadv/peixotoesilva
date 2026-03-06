import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-[80px] w-full rounded-md border border-[#DDD4C7] bg-white px-4 py-3 text-sm text-[#1E2430] outline-none transition placeholder:text-[#8B8F97] focus-visible:ring-2 focus-visible:ring-[#B89A63]/40",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
