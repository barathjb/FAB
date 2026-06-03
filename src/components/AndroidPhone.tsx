import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wifi, 
  Signal, 
  Battery, 
  Bell, 
  BellOff, 
  Sparkles, 
  CornerDownRight, 
  Trash2, 
  RotateCcw,
  Plus,
  Play,
  Moon,
  Sun
} from "lucide-react";
import { AppNotification, NotificationStatus } from "../types";
import { FloatingButton } from "./FloatingButton";
import { NotificationBanner } from "./NotificationBanner";

// Mock activities presets
const MOCK_MESSAGES: Omit<AppNotification, "id" | "timestamp">[] = [
  {
    appName: "Messages",
    appColor: "#1A73E8",
    title: "Liam Parker",
    body: "Are we still meeting at the cafe in 15 minutes?",
    iconType: "chat",
  },
  {
    appName: "System Settings",
    appColor: "#34A853",
    title: "Battery Charged",
    body: "Battery is fully charged. Unplug charger to save energy.",
    iconType: "system",
  },
  {
    appName: "Security Guard",
    appColor: "#EA4335",
    title: "New Sign-in Alert",
    body: "An unrecognized device signed into your work container account.",
    iconType: "alert",
  },
  {
    appName: "Social Connect",
    appColor: "#F4B400",
    title: "Clara Bennett tagged you",
    body: "Clara commented: 'This looks incredibly cool! Must try next week!'",
    iconType: "social",
  },
  {
    appName: "AI Companion",
    appColor: "#8250DF",
    title: "Smart Tip",
    body: "Based on your schedule, you have 2 hours of quiet time coming up soon.",
    iconType: "social",
  }
];

interface RunningApp {
  id: string;
  name: string;
  color: string;
  ram: string;
}

const INITIAL_RUNNING_APPS: RunningApp[] = [
  { id: "app-msg", name: "Messages", color: "#1A73E8", ram: "182 MB" },
  { id: "app-sec", name: "Security Gate", color: "#EA4335", ram: "114 MB" },
  { id: "app-soc", name: "Social Connect", color: "#F4B400", ram: "328 MB" },
  { id: "app-ai", name: "AI Companion", color: "#8250DF", ram: "411 MB" },
  { id: "app-clk", name: "System Clock", color: "#34A853", ram: "44 MB" },
];

export function AndroidPhone() {
  const [notificationStatus, setNotificationStatus] = useState<NotificationStatus>("on");
  const [activeBanner, setActiveBanner] = useState<AppNotification | null>(null);
  const [history, setHistory] = useState<AppNotification[]>([]);
  const [blockedCount, setBlockedCount] = useState(0);
  const [timeStr, setTimeStr] = useState("13:04");
  const [showHistoryOverlay, setShowHistoryOverlay] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Track currently active memory processes / running apps
  const [runningApps, setRunningApps] = useState<RunningApp[]>(INITIAL_RUNNING_APPS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic real-time update of status bar clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, "0");
      const minutes = String(now.getMinutes()).padStart(2, "0");
      setTimeStr(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  // Quick sound generator using modern browser synthesizer (simple beep frequency match)
  const playNotificationSound = (type: "receive" | "toggle-on" | "toggle-off" | "blocked" | "clear-apps") => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === "receive") {
        // Double sweet chirp
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime); // A5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.08);

        setTimeout(() => {
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(1109.73, ctx.currentTime); // C#6
          gain2.gain.setValueAtTime(0.08, ctx.currentTime);
          osc2.start();
          osc2.stop(ctx.currentTime + 0.12);
        }, 100);
      } else if (type === "toggle-on") {
        // Ascending alert swoop
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } else if (type === "toggle-off") {
        // Descending bubble drop
        osc.type = "triangle";
        osc.frequency.setValueAtTime(554.37, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(277.18, ctx.currentTime + 0.22);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
        osc.start();
        osc.stop(ctx.currentTime + 0.22);
      } else if (type === "blocked") {
        // Quiet dull thud indicating blocked activity
        osc.type = "sine";
        osc.frequency.setValueAtTime(120, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === "clear-apps") {
        // Sweep / static clear noise representing swept processes
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      // Audio context may require click interaction or be unsupported in sandboxed frames
    }
  };

  const clearMemoryAndSilence = () => {
    // Explicitly set notifications off (silenced)
    setNotificationStatus("off");
    
    if (activeBanner) {
      setActiveBanner(null);
    }

    const wasRunning = runningApps.length > 0;
    const closedCount = runningApps.length;
    const totalFreedRam = runningApps.reduce((acc, app) => acc + parseInt(app.ram), 0);

    // Clear memory lists instantly
    setRunningApps([]);

    // Always play the high-tech memory clearance clean sound
    playNotificationSound("clear-apps");

    if (wasRunning) {
      setToastMessage(`Muted alerts & swiped ${closedCount} apps. Freed ${totalFreedRam}MB RAM!`);
    } else {
      setToastMessage("Muted alerts. Background tasks are already optimized.");
    }

    // Dismiss toast
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Restore simulated apps
  const reloadRunningApps = () => {
    setRunningApps(INITIAL_RUNNING_APPS);
    setToastMessage("Background applications restarted successfully.");
    setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  };

  // Trigger high relevance push notification
  const handleTriggerMessage = () => {
    const randomIndex = Math.floor(Math.random() * MOCK_MESSAGES.length);
    const mock = MOCK_MESSAGES[randomIndex];
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newNotif: AppNotification = {
      ...mock,
      id: `${Date.now()}-${Math.random()}`,
      timestamp,
    };

    if (notificationStatus === "on") {
      playNotificationSound("receive");
      setActiveBanner(newNotif);
      setHistory((prev) => [newNotif, ...prev].slice(0, 50)); // Keep last 50
    } else {
      playNotificationSound("blocked");
      setBlockedCount((prev) => prev + 1);
    }
  };

  const handleDismissBanner = (id: string) => {
    if (activeBanner?.id === id) {
      setActiveBanner(null);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    setBlockedCount(0);
  };

  return (
    <div className={`relative w-full max-w-sm h-[740px] rounded-[48px] overflow-hidden border-8 border-neutral-900 shadow-2xl flex flex-col justify-between transition-all duration-500 ease-in-out ${
      isDarkMode ? "bg-neutral-950 text-neutral-100" : "bg-neutral-50 text-neutral-900 border-neutral-300"
    }`}>
      {/* Top Punch Hole / Camera Notch */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-28 h-6 rounded-full bg-neutral-900 z-50 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-neutral-800 border border-neutral-700/40 ml-16" />
      </div>

      {/* Android Top Status Bar */}
      <div className={`h-12 w-full px-6 flex items-center justify-between text-xs z-30 select-none ${
        isDarkMode ? "bg-neutral-950/80 text-neutral-400" : "bg-neutral-50/80 text-neutral-600"
      }`}>
        <span className="font-sans font-medium tracking-wide mt-1 text-2xs z-30">{timeStr}</span>
        
        {/* Quick status bar icons */}
        <div className="flex items-center gap-1.5 mt-1">
          {notificationStatus === "on" ? (
            <Bell className="w-3.5 h-3.5 text-indigo-400" />
          ) : (
            <BellOff className="w-3.5 h-3.5 text-neutral-500" />
          )}
          <Wifi className="w-3.5 h-3.5" />
          <Signal className="w-3.5 h-3.5" />
          <Battery className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Main Core View Area */}
      <div className="flex-1 w-full overflow-y-auto px-5 pt-3 pb-24 relative select-none scrollbar-none">
        
        {/* Slide-down Android Banner alert portal */}
        <AnimatePresence>
          {activeBanner && (
            <NotificationBanner
              notification={activeBanner}
              onDismiss={handleDismissBanner}
            />
          )}
        </AnimatePresence>

        {/* Wallpaper Deco Mesh */}
        <div className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col gap-5 mt-2">
          {/* Top Title Block */}
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-2xs font-semibold tracking-wider font-mono uppercase ${
                isDarkMode ? "text-indigo-400" : "text-indigo-600"
              }`}>
                Android Custom ROM
              </p>
              <h2 className={`text-2xl font-bold tracking-tight font-sans mt-0.5 ${
                isDarkMode ? "text-neutral-100" : "text-neutral-900"
              }`}>
                M3 Floating FAB
              </h2>
            </div>

            {/* Quick Dark Mode Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl transition-colors ${
                isDarkMode ? "bg-neutral-900 hover:bg-neutral-800 text-amber-400" : "bg-neutral-200 hover:bg-neutral-300 text-indigo-900"
              }`}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </motion.button>
          </div>

          {/* Current Mode Visual Dashboard Status Container */}
          <div className={`rounded-3xl p-5 border transition-all duration-300 ${
            notificationStatus === "on"
              ? isDarkMode 
                ? "bg-indigo-950/20 border-indigo-800/40 text-indigo-200 shadow-lg shadow-indigo-950/20" 
                : "bg-indigo-50 border-indigo-200 text-indigo-900 shadow-md"
              : isDarkMode 
                ? "bg-neutral-900/40 border-neutral-800 text-neutral-400" 
                : "bg-neutral-100 border-neutral-200 text-neutral-600"
          }`}>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-2xs uppercase tracking-wider font-mono font-medium">
                  Current Status
                </span>
                <h3 className={`text-xl font-bold tracking-tight mt-1 transition-all ${
                  notificationStatus === "on" ? "text-indigo-400" : "text-neutral-400"
                }`}>
                  {notificationStatus === "on" ? "Ring Mode (On)" : "DND Mode (Off)"}
                </h3>
              </div>
              <div className={`p-2.5 rounded-2xl transition-colors ${
                notificationStatus === "on" 
                  ? "bg-indigo-600/15 text-indigo-400" 
                  : "bg-neutral-800/60 text-neutral-500"
              }`}>
                {notificationStatus === "on" ? (
                  <Bell className="w-5 h-5 animate-pulse" />
                ) : (
                  <BellOff className="w-5 h-5" />
                )}
              </div>
            </div>

            <p className="text-xs text-neutral-400 mt-3 leading-relaxed">
              {notificationStatus === "on"
                ? "Banners slide down from the notification drawer, accompanied by system audio."
                : "Alerts are silently filtered. Use the manual switch below to restore tone."}
            </p>

            {notificationStatus === "off" && (
              <button
                onClick={() => {
                  setNotificationStatus("on");
                  playNotificationSound("toggle-on");
                  setToastMessage("Notification ringtone restored successfully!");
                  setTimeout(() => setToastMessage(null), 2500);
                }}
                className={`mt-4 w-full py-2.5 text-2xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  isDarkMode 
                    ? "bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 border border-indigo-500/20" 
                    : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md"
                }`}
              >
                <Bell className="w-3.5 h-3.5" />
                Turn Notifications ON
              </button>
            )}

            {/* Simulated Live Block Counter */}
            {notificationStatus === "off" && blockedCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3.5 pt-3.5 border-t border-dashed border-neutral-800/50 flex items-center justify-between"
              >
                <span className="text-2xs font-mono text-red-400 font-semibold tracking-wide">
                  Blocked Alerts:
                </span>
                <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
                  {blockedCount} suppressed
                </span>
              </motion.div>
            )}
          </div>

          {/* Interactive Trigger Center */}
          <div className={`rounded-3xl p-5 border ${
            isDarkMode ? "bg-neutral-900/60 border-neutral-800/60" : "bg-white border-neutral-200 shadow-sm"
          }`}>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 font-mono mb-3">
              Trigger Center
            </h4>
            
            <p className="text-2xs text-neutral-500 mb-3.5">
              Simulate standard app actions to confirm toggle functionality.
            </p>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleTriggerMessage}
              className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/15 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Simulate Message Action
            </motion.button>

            {/* Quick Status Bar Alert */}
            <div className={`mt-4 pt-3.5 border-t border-neutral-800/60 flex items-center justify-between text-2xs`}>
              <span className="text-neutral-500">Last simulated action:</span>
              <span className="text-neutral-300 font-mono">Random OS Signal</span>
            </div>
          </div>

          {/* Running Background Apps Memory Dashboard */}
          <div className={`p-4 rounded-3xl border text-xs gap-3 flex flex-col ${
            isDarkMode ? "bg-neutral-900/50 border-neutral-800/40" : "bg-neutral-100/70 border-neutral-200/50"
          }`}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5 font-semibold text-neutral-400">
                <div className="relative w-2 h-2 rounded-full bg-emerald-500">
                  <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75" />
                </div>
                <span>RAM & Task Manager</span>
              </div>
              
              {runningApps.length === 0 && (
                <button
                  onClick={reloadRunningApps}
                  className="text-2xs font-mono text-indigo-400 hover:text-indigo-300 flex items-center gap-1 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/25 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  Restore Apps
                </button>
              )}
            </div>

            <AnimatePresence mode="popLayout">
              {runningApps.length === 0 ? (
                <motion.div
                  key="empty-ram"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center justify-center py-4 text-center text-emerald-400 gap-1 bg-emerald-500/5 rounded-2xl border border-emerald-500/10"
                >
                  <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                  <span className="font-bold text-2xs uppercase tracking-wide">RAM Optimized & Safe</span>
                  <span className="text-neutral-500 text-[10px]">Tapping the FAB closed all active processes!</span>
                </motion.div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {runningApps.map((app) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={`px-2.5 py-1.5 rounded-xl border flex items-center gap-1.5 text-2xs ${
                        isDarkMode ? "bg-neutral-950 border-neutral-800" : "bg-white border-neutral-200"
                      }`}
                    >
                      <div
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: app.color }}
                      />
                      <span className="font-medium text-neutral-300">{app.name}</span>
                      <span className="font-mono text-[9px] text-neutral-500 bg-neutral-800/15 px-1 rounded">
                        {app.ram}
                      </span>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Dynamic Toggle Button Stats Panel Container */}
          <div className={`p-4 rounded-3xl border text-xs gap-3 flex flex-col ${
            isDarkMode ? "bg-neutral-900/40 border-neutral-800/50" : "bg-neutral-100/50 border-neutral-200/60"
          }`}>
            <div className="flex justify-between items-center">
              <span className="font-semibold text-neutral-400">Status Logs</span>
              <div className="flex gap-2">
                <button
                  onClick={clearHistory}
                  disabled={history.length === 0 && blockedCount === 0}
                  className="p-1 px-1.5 hover:bg-neutral-800/50 disabled:opacity-30 rounded-lg text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
                  title="Clear history logs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {history.length === 0 ? (
              <div className="text-center py-5 text-neutral-500 italic text-2xs">
                No notifications logged yet. Click simulate message while Ring Mode is ON.
              </div>
            ) : (
              <div className="flex flex-col gap-2 max-h-44 overflow-y-auto pr-1">
                {history.map((h) => (
                  <div
                    key={h.id}
                    className={`p-2 rounded-xl border text-2xs flex gap-2.5 items-start ${
                      isDarkMode ? "bg-neutral-900/60 border-neutral-800/50" : "bg-white border-neutral-200"
                    }`}
                  >
                    <div
                      className="w-4 h-4 rounded-md shrink-0 flex items-center justify-center text-[8px]"
                      style={{ backgroundColor: h.appColor }}
                    >
                      <Sparkles className="w-2.5 h-2.5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between font-bold text-neutral-300">
                        <span>{h.appName}</span>
                        <span className="font-mono text-[9px] font-normal text-neutral-500">{h.timestamp}</span>
                      </div>
                      <p className="text-neutral-400 line-clamp-1 mt-0.5">{h.title}: {h.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Android Native Pop Toast notifications overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className={`absolute bottom-24 left-1/2 transform -translate-x-1/2 z-50 text-[10px] sm:text-xs text-neutral-200 px-4 py-2 rounded-full border shadow-2xl flex items-center gap-1.5 whitespace-nowrap ${
              isDarkMode ? "bg-neutral-900/90 border-neutral-800" : "bg-white/95 border-neutral-200 text-neutral-800"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="font-sans font-medium tracking-wide">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Bottom Floating Button Placement Drawer */}
      {/* Absolute positioning inside the Phone to mimic natural bottom-right FAB anchoring! */}
      <div className="absolute bottom-6 right-6 z-40">
        <FloatingButton
          status={notificationStatus}
          onToggle={clearMemoryAndSilence}
        />
      </div>

      {/* Decorative Navigation Bar / Bottom Gesture pill */}
      <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 rounded-full bg-neutral-800 z-50 pointer-events-none" />
    </div>
  );
}
