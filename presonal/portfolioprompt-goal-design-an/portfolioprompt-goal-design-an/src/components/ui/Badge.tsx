import React from 'react'
import { clsx } from 'clsx'

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  color?: "accent" | "highlight" | "secondary";
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  color = "accent",
  ...props
}) => {
  const colorMap = {
    accent: "bg-accent text-bg",
    highlight: "bg-highlight text-bg",
    secondary: "bg-secondary text-bg"
  };
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2 py-0.5 rounded-lg font-semibold text-xs",
        colorMap[color],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};