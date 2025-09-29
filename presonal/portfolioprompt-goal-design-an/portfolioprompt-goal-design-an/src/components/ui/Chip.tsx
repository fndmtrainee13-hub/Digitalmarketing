import React from 'react'
import { clsx } from 'clsx'

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement> {
  color?: "accent" | "accent2" | "highlight" | "secondary";
}

export const Chip: React.FC<ChipProps> = ({
  children,
  className,
  color = "accent",
  ...props
}) => {
  const colorMap = {
    accent: "bg-accent/10 text-accent border-accent",
    accent2: "bg-accent2/10 text-accent2 border-accent2",
    highlight: "bg-highlight/10 text-highlight border-highlight",
    secondary: "bg-surface2 text-secondary border-surface2"
  };
  return (
    <div
      className={clsx(
        "inline-flex items-center px-3 py-1 rounded-full border font-medium text-xs transition-all select-none",
        colorMap[color],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};