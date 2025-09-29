import React, { ReactNode, useRef, useState } from 'react'
import { clsx } from 'clsx'

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
  const [show, setShow] = useState(false);
  const timer = useRef<NodeJS.Timeout | null>(null);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => {
        timer.current = setTimeout(() => setShow(true), 120);
      }}
      onMouseLeave={() => {
        if (timer.current) clearTimeout(timer.current);
        setShow(false);
      }}
    >
      {children}
      {show && (
        <div
          className={clsx(
            "absolute z-50 left-1/2 -translate-x-1/2 mt-2 px-3 py-1 rounded-lg bg-surface2 text-secondary text-xs shadow-lg whitespace-nowrap",
            "border border-accent animate-fadeIn"
          )}
          role="tooltip"
        >
          {content}
        </div>
      )}
    </span>
  );
};