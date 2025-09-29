import React from 'react'
import { clsx } from 'clsx'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={clsx(
        "w-full rounded-xl border border-surface2 bg-surface2 px-4 py-2 text-text placeholder-secondary focus:border-accent focus:ring-2 focus:ring-accent outline-none transition-all",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";