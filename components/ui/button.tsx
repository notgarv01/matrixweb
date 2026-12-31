import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const variantClasses =
      variant === "outline"
        ? "border border-white/15 bg-transparent text-white hover:bg-white/10"
        : variant === "ghost"
          ? "bg-transparent text-slate-300 hover:bg-white/10 hover:text-white"
          : "bg-sky-400 text-slate-950 hover:bg-sky-300";

    const sizeClasses =
      size === "sm"
        ? "h-9 px-3 text-xs"
        : size === "lg"
          ? "h-12 px-8 text-base"
          : "h-10 px-5 text-sm";

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
          variantClasses,
          sizeClasses,
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
