import React from 'react'
import { clsx } from 'clsx'

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={clsx(
        "w-full rounded-xl border border-surface2 bg-surface2 px-4 py-2 text-text placeholder-secondary focus:border-accent focus:ring-2 focus:ring-accent outline-none transition-all resize-none",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";