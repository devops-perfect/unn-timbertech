import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "header" | "footer" | "main";
  size?: "default" | "wide" | "narrow";
}

export function Container({
  as: Component = "div",
  size = "default",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        size === "default" && "max-w-[1280px]",
        size === "wide" && "max-w-[1400px]",
        size === "narrow" && "max-w-[1040px]",
        className
      )}
      {...props}
    />
  );
}
