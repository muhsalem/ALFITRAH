import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "border-b border-border/60 rounded-md overflow-hidden transition-colors",
      "data-[state=open]:bg-gold/5 data-[state=open]:border-gold/40",
      className,
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-3 py-4 px-3 text-sm font-medium cursor-pointer transition-all text-start rounded-md",
        "hover:bg-muted/40",
        "focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "data-[state=open]:text-primary data-[state=open]:font-semibold",
        "[&[data-state=open]>span.acc-chev]:rotate-180",
        className,
      )}
      {...props}
    >
      <span className="flex-1">{children}</span>
      <span
        aria-hidden="true"
        className="acc-state inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border text-[13px] font-bold leading-none text-muted-foreground group-data-[state=open]:border-gold group-data-[state=open]:bg-gold group-data-[state=open]:text-white"
      >
        <span className="group-data-[state=open]:hidden">+</span>
        <span className="hidden group-data-[state=open]:inline">−</span>
      </span>
      <ChevronDown
        aria-hidden="true"
        className="acc-chev h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:text-gold"
      />
      <span className="sr-only group-data-[state=closed]:inline group-data-[state=open]:hidden">
        (مغلق — اضغط للفتح / collapsed, press to expand)
      </span>
      <span className="sr-only group-data-[state=open]:inline group-data-[state=closed]:hidden">
        (مفتوح — اضغط للإغلاق / expanded, press to collapse)
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("px-3 pb-4 pt-1", className)}>{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;


export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
