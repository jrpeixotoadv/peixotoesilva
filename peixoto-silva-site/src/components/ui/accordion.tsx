import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type AccordionContextValue = {
  value: string | null;
  setValue: (value: string | null) => void;
  collapsible?: boolean;
};

const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const ItemContext = React.createContext<{ value: string } | null>(null);

export function Accordion({
  children,
  className,
  type = "single",
  collapsible = false,
}: React.HTMLAttributes<HTMLDivElement> & { type?: "single"; collapsible?: boolean }) {
  const [value, setValueState] = React.useState<string | null>(null);

  const setValue = React.useCallback(
    (next: string | null) => {
      setValueState((prev) => {
        if (prev === next && collapsible) return null;
        return next;
      });
    },
    [collapsible]
  );

  return (
    <AccordionContext.Provider value={{ value, setValue, collapsible }}>
      <div className={cn(className)} data-type={type}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({ className, value, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  return (
    <ItemContext.Provider value={{ value }}>
      <div className={cn("overflow-hidden", className)} {...props}>
        {children}
      </div>
    </ItemContext.Provider>
  );
}

export function AccordionTrigger({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const accordion = React.useContext(AccordionContext);
  const item = React.useContext(ItemContext);

  if (!accordion || !item) {
    throw new Error("AccordionTrigger must be used inside Accordion and AccordionItem");
  }

  const open = accordion.value === item.value;

  return (
    <button
      type="button"
      className={cn("flex w-full items-center justify-between gap-4 py-5 font-medium transition", className)}
      onClick={() => accordion.setValue(open ? null : item.value)}
      {...props}
    >
      <span>{children}</span>
      <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} />
    </button>
  );
}

export function AccordionContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const accordion = React.useContext(AccordionContext);
  const item = React.useContext(ItemContext);

  if (!accordion || !item) {
    throw new Error("AccordionContent must be used inside Accordion and AccordionItem");
  }

  const open = accordion.value === item.value;

  return (
    <div className={cn("grid transition-all duration-200 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} {...props}>
      <div className="overflow-hidden">
        <div className={cn(className)}>{children}</div>
      </div>
    </div>
  );
}
