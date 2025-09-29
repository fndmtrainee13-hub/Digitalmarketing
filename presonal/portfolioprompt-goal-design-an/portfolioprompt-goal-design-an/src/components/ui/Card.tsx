import React from 'react'
import { clsx } from 'clsx'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, children, glass = false, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx(
        "rounded-2xl p-6 shadow-glass border border-surface2 transition-all",
        glass
          ? "bg-surface/80 backdrop-blur-sm"
          : "bg-surface",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
Card.displayName = "Card";