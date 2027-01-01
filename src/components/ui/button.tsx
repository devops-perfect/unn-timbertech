import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-accent text-[15px] font-semibold uppercase tracking-[0.06em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-navy text-white hover:bg-navy-dark",
        outline:
          "border border-navy/35 bg-transparent text-navy hover:border-navy hover:bg-navy hover:text-white",
        outlineLight:
          "border border-white/40 bg-transparent text-white hover:border-white hover:bg-white hover:text-navy-dark",
        secondary: "bg-white text-navy-dark hover:bg-off-white",
        ghost: "text-charcoal hover:bg-light-grey hover:text-navy",
        link: "p-0 h-auto text-navy underline-offset-4 hover:underline hover:translate-y-0",
      },
      size: {
        default: "h-11 px-6 rounded-[2px]",
        sm: "h-9 px-4 text-xs rounded-[2px]",
        lg: "h-12 px-7 text-sm rounded-[2px]",
        icon: "h-10 w-10 rounded-[2px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
