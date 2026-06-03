import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Circle } from "lucide-react";
import { NotificationStatus } from "../types";

interface FloatingButtonProps {
  status: NotificationStatus;
  onToggle: () => void;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function FloatingButton({ status, onToggle }: FloatingButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now(),
      x,
      y,
    };

    setRipples((prev) => [...prev, newRipple]);
    onToggle();

    // Remove the ripple after completion
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 600);
  };

  const isActive = status === "on";

  return (
    <div className="relative flex flex-col items-end gap-3 z-50">
      {/* Dynamic Mini Status Label */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute bottom-16 right-0 mr-1 px-3 py-1.5 rounded-lg bg-neutral-900 text-neutral-50 text-xs font-sans tracking-wide shadow-md whitespace-nowrap pointer-events-none"
          >
            {isActive ? "Toggle mode & Close all apps" : "Toggle mode & Close all apps"}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Material 3 Floating Action Button */}
      <motion.button
        id="android-fab-toggle"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative overflow-hidden w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm cursor-pointer transition-all duration-300 select-none
          opacity-20 hover:opacity-90 active:opacity-100 backdrop-blur-md
          ${
            isActive
              ? "bg-indigo-500/25 text-indigo-300 border border-indigo-500/30"
              : "bg-neutral-800/20 text-neutral-500 border border-neutral-700/20"
          }
        `}
        aria-label="Toggle notifications"
      >
        {/* Custom M3 Click Ripples */}
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ transform: "scale(0)", opacity: 0.5 }}
            animate={{ transform: "scale(4)", opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`absolute rounded-full pointer-events-none ${
              isActive ? "bg-white/40" : "bg-neutral-100/20"
            }`}
            style={{
              left: ripple.x,
              top: ripple.y,
              width: "30px",
              height: "30px",
              marginLeft: "-15px",
              marginTop: "-15px",
            }}
          />
        ))}

        {/* Dynamic Icon with Morph-style Transition */}
        <AnimatePresence mode="wait">
          {isActive ? (
            <motion.div
              key="circle-active"
              initial={{ scale: 0.6, rotate: -45, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.6, rotate: 45, opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <Circle className="w-5 h-5 stroke-[2.5] fill-current" />
            </motion.div>
          ) : (
            <motion.div
              key="circle-off"
              initial={{ scale: 0.6, rotate: 45, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.6, rotate: -45, opacity: 0 }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <Circle className="w-5 h-5 stroke-[2.5]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
