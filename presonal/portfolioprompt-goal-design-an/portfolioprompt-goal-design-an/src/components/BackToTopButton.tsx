import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { clsx } from 'clsx'

export const BackToTopButton: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className={clsx(
        "fixed bottom-6 right-6 z-50 bg-surface2 border-2 border-accent shadow-neon rounded-full p-3 transition-all",
        "hover:bg-accent hover:text-bg hover:shadow-neon-magenta",
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
      aria-label="Back to top"
      onClick={handleClick}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp size={24} />
    </button>
  );
};