import { motion, PanInfo } from "motion/react";
import { AppNotification } from "../types";
import { MessageSquare, AlertTriangle, ShieldCheck, Share2, Clipboard, Sparkles } from "lucide-react";

interface NotificationBannerProps {
  notification: AppNotification;
  onDismiss: (id: string) => void;
}

export function NotificationBanner({ notification, onDismiss }: NotificationBannerProps) {
  const getIcon = () => {
    switch (notification.iconType) {
      case "chat":
        return <MessageSquare className="w-4 h-4 text-white" />;
      case "alert":
        return <AlertTriangle className="w-4 h-4 text-white" />;
      case "system":
        return <ShieldCheck className="w-4 h-4 text-white" />;
      default:
        return <Sparkles className="w-4 h-4 text-white" />;
    }
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      onDismiss(notification.id);
    }
  };

  return (
    <motion.div
      initial={{ y: -60, x: 0, opacity: 0, scale: 0.95 }}
      animate={{ y: 0, x: 0, opacity: 1, scale: 1 }}
      exit={{ y: -30, opacity: 0, scale: 0.95 }}
      drag="x"
      dragConstraints={{ left: -150, right: 150 }}
      onDragEnd={handleDragEnd}
      whileDrag={{ scale: 0.98, opacity: 0.8 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 30,
      }}
      className="absolute top-14 left-4 right-4 z-40 bg-neutral-900/95 backdrop-blur-md text-neutral-100 rounded-2xl p-3.5 shadow-2xl border border-neutral-800 cursor-grab active:cursor-grabbing select-none"
    >
      {/* App Header Bar */}
      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-neutral-800/60">
        <div className="flex items-center gap-1.5">
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center shadow-inner"
            style={{ backgroundColor: notification.appColor }}
          >
            {getIcon()}
          </div>
          <span className="text-2xs font-semibold text-neutral-400 font-sans tracking-wide">
            {notification.appName}
          </span>
          <span className="text-2xs text-neutral-500 font-sans">&bull; now</span>
        </div>
        
        {/* Swipe Handle Indicator */}
        <div className="w-6 h-1 rounded-full bg-neutral-700/60" />
      </div>

      {/* Notification Body */}
      <div>
        <h4 className="text-xs font-bold text-neutral-100 font-sans tracking-tight">
          {notification.title}
        </h4>
        <p className="text-xs text-neutral-400 mt-0.5 line-clamp-2 leading-relaxed">
          {notification.body}
        </p>
      </div>

      {/* Quick Action Pills */}
      <div className="flex gap-2 mt-2.5">
        <button
          onClick={() => onDismiss(notification.id)}
          className="text-2xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors px-2.5 py-1 bg-neutral-800/40 hover:bg-neutral-800 rounded-lg"
        >
          Dismiss
        </button>
        {notification.iconType === "chat" && (
          <button
            onClick={() => {
              alert("Reply actions would be handled here in standard OS apps.");
              onDismiss(notification.id);
            }}
            className="text-2xs font-medium text-neutral-300 hover:text-neutral-100 transition-colors px-2.5 py-1 bg-neutral-800/40 hover:bg-neutral-800 rounded-lg"
          >
            Reply
          </button>
        )}
      </div>
    </motion.div>
  );
}
