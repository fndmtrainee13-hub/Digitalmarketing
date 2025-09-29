import React from 'react'
import { clsx } from 'clsx'

export interface IconProps
  extends React.HTMLAttributes<SVGElement> {
  color?: "accent" | "accent2" | "highlight" | "secondary";
  size?: number;
}

export const Icon: React.FC<IconProps> = ({
  children,
  color = "accent",
  className,
  size = 20,
  ...props
}) => {
  const colorMap = {
    accent: "text-accent",
    accent2: "text-accent2",
    highlight: "text-highlight",
    secondary: "text-secondary"
  };
  return (
    <span
      className={clsx("inline-flex items-center justify-center", className)}
      style={{ fontSize: size, width: size, height: size }}
      {...props}
    >
      {children}
    </span>
  );
};