import { useState, useEffect, useRef } from 'react';
import { NotificationItem, AppItem, FabConfig } from '../types';
import { 
  Wifi, Signal, Battery, X, Smartphone, 
  Bell, Layers, Ban, AppWindow, Sparkles, CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { playTap, playSweep, playSuccessChime } from '../utils/audio';

interface AndroidMockupProps {
  notifications: NotificationItem[];
  apps: AppItem[];
  fabConfig: FabConfig;
  onClearAll: () => void;
  onRemoveNotification: (id: string) => void;
  onKillApp: (id: string) => void;
  systemState: 'busy' | 'clearing' | 'clean';
  timeStr: string;
  notificationsEnabled: boolean;
  onToggleNotificationsEnabled: (enabled: boolean) => void;
}

export default function AndroidMockup({
  notifications,
  apps,
  fabConfig,
  onClearAll,
  onRemoveNotification,
  onKillApp,
  systemState,
  timeStr,
  notificationsEnabled,
  onToggleNotificationsEnabled
}: AndroidMockupProps) {
  // Tabs: 'notifications' | 'apps' | 'both'
  const [activeTab, setActiveTab] = useState<'notifications' | 'apps'>('notifications');
  const [rippleActive, setRippleActive] = useState(false);
  const phoneScreenRef = useRef<HTMLDivElement>(null);

  // Trigger cleardown wave animation
  const handleFabClick = () => {
    if (systemState === 'clearing') return;
    setRippleActive(true);
    onClearAll();
    setTimeout(() => {
      setRippleActive(false);
    }, 1200);
  };

  // Live active count calculators
  const activeNotifs = notifications;
  const activeApps = apps.filter(app => !app.isKilled);
  const totalRamUsed = apps.reduce((acc, app) => acc + (app.isKilled ? 0 : app.ramUsage), 0);
  const avgCpuUsed = activeApps.length > 0 
    ? Math.round(activeApps.reduce((acc, app) => acc + app.cpuUsage, 0) / activeApps.length) 
    : 0;

  // Determine FAB size classes
  const getFabSizeClass = () => {
    switch (fabConfig.size) {
      case 'sm': return 'w-11 h-11 text-xs';
      case 'md': return 'w-14 h-14 text-sm';
      case 'lg': return 'w-16 h-16 text-base';
      case 'xl': return 'w-20 h-20 text-lg';
      default: return 'w-14 h-14';
    }
  };

  // Determine translucent background style based on theme & options
  const getFabStyle = () => {
    const alpha = fabConfig.opacity / 100;
    const borderAlpha = fabConfig.borderStrength / 100;
    const blur = `${fabConfig.blurAmount}px`;

    let bgColor = `rgba(255, 255, 255, ${alpha})`;
    let borderColor = `rgba(255, 255, 255, ${borderAlpha})`;
    let textColor = 'text-neutral-900';

    if (fabConfig.customTheme === 'translucent-dark') {
      bgColor = `rgba(18, 18, 18, ${alpha})`;
      borderColor = `rgba(255, 255, 255, ${borderAlpha * 0.4})`;
      textColor = 'text-neutral-100';
    } else if (fabConfig.customTheme === 'glass-cyan') {
      bgColor = `rgba(6, 182, 212, ${alpha * 0.75})`;
      borderColor = `rgba(34, 211, 238, ${borderAlpha})`;
      textColor = 'text-cyan-950';
    } else if (fabConfig.customTheme === 'glass-amber') {
      bgColor = `rgba(245, 158, 11, ${alpha * 0.75})`;
      borderColor = `rgba(251, 191, 36, ${borderAlpha})`;
      textColor = 'text-amber-950';
    }

    return {
      backgroundColor: bgColor,
      borderColor: borderColor,
      backdropFilter: `blur(${blur})`,
      WebkitBackdropFilter: `blur(${blur})`,
    };
  };

  return (
    <div 
      id="android-phone-mock" 
      className="relative flex flex-col items-center select-none"
    >
      {/* Outer Phone Shell Case */}
      <div 
        id="phone-casing" 
        className="relative w-[340px] h-[670px] sm:w-[360px] sm:h-[700px] bg-neutral-950 rounded-[48px] p-3.5 shadow-[0_0_50px_-12px_rgba(0,0,0,0.8)] border-[6px] border-neutral-800 flex flex-col overflow-hidden"
      >
        {/* Dynamic Island Notch */}
        <div 
          id="camera-notch" 
          className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-6 bg-neutral-900 rounded-full z-40 border border-neutral-800/60 flex items-center justify-center"
        >
          {/* Subtle camera lens glare */}
          <div className="w-2.5 h-2.5 bg-neutral-950 rounded-full border border-neutral-800 flex items-center justify-center mr-1">
            <div className="w-1 h-1 bg-cyan-900/60 rounded-full" />
          </div>
          <div className="w-1.5 h-1.5 bg-neutral-950 rounded-full" />
        </div>

        {/* Inner Phone Screen */}
        <div 
          ref={phoneScreenRef}
          id="phone-screen" 
          className="relative flex-1 rounded-[38px] overflow-hidden flex flex-col bg-neutral-900 justify-between select-none"
        >
          {/* Premium Mesh Cyber Punk Procedural CSS Wallpaper Background */}
          <div className="absolute inset-0 bg-neutral-950 z-0">
            <div className="absolute top-[-20%] left-[-20%] w-[140%] h-[140%] opacity-80 mix-blend-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/55 via-neutral-950 to-neutral-950" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[120%] h-[120%] opacity-40 mix-blend-color-dodge bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-neutral-950 via-pink-900/25 to-indigo-950/20" />
            {/* Subtle grid mesh overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px]" />
          </div>

          {/* Android Status Bar */}
          <div 
            id="status-bar" 
            className="relative z-30 flex justify-between items-center px-6 pt-3 pb-2 text-white/90 text-xs font-mono select-none"
          >
            <span>{timeStr}</span>
            <div className="flex items-center gap-1.5">
              {!notificationsEnabled && (
                <Ban size={10} className="text-indigo-400 mr-0.5 animate-pulse" title="Do Not Disturb Active" />
              )}
              <Signal size={12} className="stroke-[2.5]" />
              <span className="text-[10px] font-bold tracking-tighter">5G</span>
              <Wifi size={12} className="stroke-[2.5]" />
              <div id="status-battery" className="flex items-center gap-0.5">
                <span className="text-[9px]">84%</span>
                <Battery size={13} className="stroke-[2.5]" />
              </div>
            </div>
          </div>

          {/* Shockwave Cleardown Ripple Overlay */}
          <AnimatePresence>
            {rippleActive && (
              <motion.div
                key="cleardown-shockwave"
                id="shockwave-animation-overlay"
                initial={{ scale: 0, opacity: 0.85 }}
                animate={{ scale: 22, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className={`absolute z-25 rounded-full pointer-events-none ${
                  fabConfig.customTheme === 'glass-cyan' 
                    ? 'bg-cyan-500/25 border-cyan-400/40' 
                    : fabConfig.customTheme === 'glass-amber'
                    ? 'bg-amber-500/20 border-amber-400/40'
                    : fabConfig.customTheme === 'translucent-dark'
                    ? 'bg-neutral-500/15 border-white/25'
                    : 'bg-white/20 border-white/30'
                } border`}
                style={{
                  // Position the wave center directly coming out from typical bottom-right FAB coordinates
                  bottom: '36px',
                  right: '36px',
                  width: '40px',
                  height: '40px',
                  transformOrigin: 'center center',
                }}
              />
            )}
          </AnimatePresence>

          {/* Screen Workspace Body */}
          <div 
            id="workspace-body" 
            className="flex-1 w-full flex flex-col justify-between pt-3 pb-4 px-4 overflow-hidden z-10"
          >
            {/* System Info Widget inside Phone */}
            <div 
              id="phone-sys-widget" 
              className="bg-white/5 backdrop-blur-md rounded-2xl p-3 border border-white/10 mb-3 shrink-0"
            >
              <div className="grid grid-cols-2 gap-2 text-center">
                <div id="stat-phone-ram" className="p-1 px-2 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-[9px] text-white/40 uppercase tracking-widest font-semibold">RAM Usage</p>
                  <p className="text-sm font-mono font-bold text-neutral-100 flex items-baseline justify-center gap-0.5">
                    {systemState === 'clearing' ? (
                      <span className="animate-pulse text-indigo-300">Sweeping...</span>
                    ) : systemState === 'clean' ? (
                      <span className="text-emerald-400">1.2 GB</span>
                    ) : (
                      <>
                        <span className="text-white">{(1.2 + totalRamUsed / 1000).toFixed(2)}</span>
                        <span className="text-[10px] text-white/30 font-normal">GB</span>
                      </>
                    )}
                  </p>
                </div>
                <div id="stat-phone-cpu" className="p-1 px-2 bg-white/5 rounded-xl border border-white/5">
                  <p className="text-[9px] text-white/40 uppercase tracking-widest font-semibold">CPU LOAD</p>
                  <p className="text-sm font-mono font-bold text-neutral-100 flex items-baseline justify-center gap-0.5">
                    {systemState === 'clearing' ? (
                      <span className="animate-pulse text-indigo-300 font-sans text-xs">Halting...</span>
                    ) : systemState === 'clean' ? (
                      <span className="text-emerald-400">4%</span>
                    ) : (
                      <>
                        <span className="text-rose-400">{2 + avgCpuUsed}%</span>
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* View Mode Tabs Toggler (Android Launcher Style) */}
            <div 
              id="phone-workspace-tabs" 
              className="flex items-center bg-white/5 backdrop-blur-md p-1 rounded-xl border border-white/10 text-xs font-sans shrink-0 mb-3"
            >
              <button
                id="btn-phone-tab-notif"
                onClick={() => { playTap(fabConfig.enableSound); setActiveTab('notifications'); }}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition cursor-pointer ${
                  activeTab === 'notifications' 
                    ? 'bg-white/10 text-white shadow-sm border border-white/10' 
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                <Bell size={12} />
                Tray ({activeNotifs.length})
              </button>
              <button
                id="btn-phone-tab-apps"
                onClick={() => { playTap(fabConfig.enableSound); setActiveTab('apps'); }}
                className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-1.5 font-medium transition cursor-pointer ${
                  activeTab === 'apps' 
                    ? 'bg-white/10 text-white shadow-sm border border-white/10' 
                    : 'text-white/40 hover:text-white/70'
                }`}
              >
                <Layers size={12} />
                Tasks ({activeApps.length})
              </button>
            </div>

            {/* List and Cards Scrollable Zone */}
            <div 
              id="scrolling-content-zone" 
              className="flex-1 w-full overflow-y-auto pr-0.5 space-y-2.5 max-h-[340px] sm:max-h-[380px] scrollbar-none"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {/* 1. NOTIFICATIONS TRAY VIEW */}
                {activeTab === 'notifications' && (
                  !notificationsEnabled ? (
                    <motion.div
                      key="notif-dnd-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-12 text-center p-4 bg-indigo-950/10 border border-indigo-500/20 rounded-2xl"
                    >
                      <div className="w-12 h-12 rounded-full bg-indigo-950/40 border border-indigo-900/40 flex items-center justify-center text-indigo-400 mb-3">
                        <Ban size={22} className="animate-pulse" />
                      </div>
                      <p className="text-xs font-semibold text-indigo-300">Do Not Disturb (DND) Active</p>
                      <p className="text-[10px] text-white/50 mt-1 px-4 leading-relaxed font-sans">
                        Notification stream is turned off. Press below or use the Sandbox control to turn it on manually.
                      </p>
                      <button
                        id="btn-phone-enable-notifs"
                        onClick={() => { playTap(fabConfig.enableSound); onToggleNotificationsEnabled(true); }}
                        className="mt-4 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 shadow-md shadow-indigo-500/10 active:scale-95"
                      >
                        <Sparkles size={11} />
                        Enable Manually
                      </button>
                    </motion.div>
                  ) : activeNotifs.length === 0 ? (
                    <motion.div
                      key="notif-empty-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-center text-emerald-400 mb-2">
                        <CheckCircle2 size={20} />
                      </div>
                      <p className="text-xs font-semibold text-neutral-200">No Notifications</p>
                      <p className="text-[10px] text-white/40 mt-1 px-4 leading-relaxed font-sans">
                        Tray is completely clean! Toggled by the custom minimal X FAB
                      </p>
                    </motion.div>
                  ) : (
                    activeNotifs.map((item) => (
                      <motion.div
                        id={`notif-card-${item.id}`}
                        key={item.id}
                        initial={{ opacity: 1, x: 0 }}
                        exit={{ 
                          opacity: 0, 
                          type: 'spring',
                          x: fabConfig.clearNotificationsSpeed > 200 ? 250 : 200, 
                          transition: { duration: 0.25 }
                        }}
                        className="bg-white/5 border border-white/10 p-3 rounded-xl shadow-lg flex gap-2.5 relative group hover:bg-white/10 transition-all cursor-pointer backdrop-blur-md"
                      >
                        {/* App Color Dot Badge */}
                        <div 
                          className="w-1.5 h-1.5 rounded-full absolute top-3.5 right-3.5 animate-pulse" 
                          style={{ backgroundColor: item.iconColor }}
                        />

                        {/* Micro Icon */}
                        <div 
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-white/10 text-[10px] font-bold text-white shadow-inner"
                          style={{ backgroundColor: `${item.iconColor}22`, borderLeft: `3px solid ${item.iconColor}` }}
                        >
                          <span style={{ color: item.iconColor }}>{item.appName[0]}</span>
                        </div>

                        {/* Text details */}
                        <div id={`notif-details-${item.id}`} className="flex-1 min-w-0 pr-3">
                          <div className="flex gap-1 items-baseline justify-between font-sans">
                            <span className="font-semibold text-[11px] text-neutral-200 block truncate">{item.appName}</span>
                            <span className="text-[9px] text-white/30 shrink-0 font-mono">{item.timestamp}</span>
                          </div>
                          <p id={`notif-title-${item.id}`} className="text-[11.5px] text-white font-medium truncate mt-0.5 font-sans">{item.title}</p>
                          <p id={`notif-content-${item.id}`} className="text-[10px] text-white/50 line-clamp-2 mt-0.5 leading-snug font-sans">{item.content}</p>
                        </div>

                        {/* Manual clear "x" trigger */}
                        <button
                          id={`btn-manual-notif-clear-${item.id}`}
                          onClick={() => { playTap(fabConfig.enableSound); onRemoveNotification(item.id); }}
                          className="p-1 rounded-md text-white/30 hover:text-white/60 hover:bg-white/5 self-center transition shrink-0 cursor-pointer"
                          title="Remove notification"
                        >
                          <X size={12} />
                        </button>
                      </motion.div>
                    ))
                  )
                )}

                {/* 2. RUNNING TASKS / APP SWITCHER VIEW */}
                {activeTab === 'apps' && (
                  activeApps.length === 0 ? (
                    <motion.div
                      key="apps-empty-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <div className="w-12 h-12 rounded-full bg-emerald-950/20 border border-emerald-900/30 flex items-center justify-center text-emerald-400 mb-2">
                        <AppWindow size={20} />
                      </div>
                      <p className="text-xs font-semibold text-neutral-200">All processes closed</p>
                      <p className="text-[10px] text-white/40 mt-1 px-4 leading-relaxed font-sans">
                        Background services terminated! Memory freed: +{(totalRamUsed > 0 ? (totalRamUsed / 1024).toFixed(1) : 1.8)}GB RAM
                      </p>
                    </motion.div>
                  ) : (
                    <div id="grid-cards-multitask" className="grid grid-cols-2 gap-2 pb-8">
                      {activeApps.map((app) => (
                        <motion.div
                          id={`app-card-${app.id}`}
                          key={app.id}
                          initial={{ opacity: 1, scale: 1 }}
                          exit={{ 
                            opacity: 0, 
                            scale: 0.7, 
                            y: 80,
                            transition: { duration: 0.22 }
                          }}
                          className="bg-white/5 p-2.5 rounded-xl border border-white/10 shadow-md flex flex-col justify-between h-[115px] relative group overflow-hidden backdrop-blur-md"
                        >
                          {/* Inner soft backdrop glow */}
                          <div className="absolute inset-0 bg-white/[0.02] -z-10 group-hover:bg-white/[0.04] transition-colors" />

                          {/* App package head indicator */}
                          <div className="flex items-center justify-between font-sans">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span 
                                className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse" 
                                style={{ backgroundColor: app.iconColor }} 
                              />
                              <span className="text-[11px] font-semibold text-neutral-200 truncate">{app.name}</span>
                            </div>
                            <button
                              id={`btn-manual-app-kill-${app.id}`}
                              onClick={() => { playTap(fabConfig.enableSound); onKillApp(app.id); }}
                              className="text-white/30 hover:text-white/60 p-0.5 rounded transition cursor-pointer"
                              title="Force Stop App"
                            >
                              <X size={11} />
                            </button>
                          </div>

                          {/* App package text micro */}
                          <span className="text-[8px] text-white/45 font-mono truncate mt-0.5 block">{app.packageName}</span>

                          {/* Stats and category metrics */}
                          <div className="mt-2 pt-2 border-t border-white/10 flex flex-col gap-0.5">
                            <div className="flex items-center justify-between text-[10px] font-mono">
                              <span className="text-white/40">Memory:</span>
                              <span className="text-white/90 font-medium">{app.ramUsage}MB</span>
                            </div>
                            <div className="flex items-center justify-between text-[10px] font-mono">
                              <span className="text-white/40">Activity:</span>
                              <span className="text-rose-400/80">{app.cpuUsage}% CPU</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Status feedback when quiet */}
            {activeNotifs.length === 0 && activeApps.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 rounded-xl p-2.5 text-center flex items-center justify-center gap-1.5 mb-2 py-2 shrink-0 font-sans"
              >
                <Sparkles size={11} className="animate-spin" />
                <span className="text-[10.5px] font-medium tracking-wide">Android OS Clean, Cool & Quiet</span>
              </motion.div>
            )}
          </div>

          {/* Android Interactive Minimal Translucent FAB with "X" Icon */}
          <div 
            id="fab-parent-container" 
            className="absolute inset-0 pointer-events-none z-30 overflow-hidden"
          >
            <motion.button
              id="android-cleardown-fab"
              drag
              dragConstraints={phoneScreenRef}
              dragElastic={0.12}
              dragMomentum={false}
              onClick={handleFabClick}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              style={getFabStyle()}
              className={`absolute bottom-6 right-6 rounded-full flex items-center justify-center ${getFabSizeClass()} border shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] cursor-pointer text-white transition-shadow duration-300 hover:shadow-cyan-500/20 select-none group touch-none pointer-events-auto`}
              disabled={systemState === 'clearing'}
              title="Drag freely! Click to cleardown & mute notifications."
            >
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Micro spinning rings around the element on active clean */}
                {systemState === 'clearing' && (
                  <div className="absolute inset-0 rounded-full border border-t-[3px] border-t-white border-transparent w-[105%] h-[105%] -left-[2.5%] -top-[2.5%] animate-spin" />
                )}

                {/* The "X" mark logo as specified by user */}
                <X 
                  className={`transition-transform duration-300 ${
                    systemState === 'clearing' ? 'rotate-180 scale-75' : 'group-hover:rotate-90'
                  }`}
                  size={fabConfig.size === 'sm' ? 16 : fabConfig.size === 'md' ? 20 : fabConfig.size === 'lg' ? 24 : 28}
                  strokeWidth={2.5}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Floating hints explaining how to trigger */}
      <span className="text-[11px] font-sans font-medium text-neutral-500 mt-2 hover:text-neutral-300 transition select-none flex flex-col items-center gap-1">
        <span className="flex items-center gap-1">
          <Smartphone size={12} />
          Drag the <strong className="text-white">X FAB</strong> freely anywhere on screen!
        </span>
        <span className="text-[10px] text-neutral-600">
          Click elements, drag FAB, or click FAB to sweep list & enable Do Not Disturb
        </span>
      </span>
    </div>
  );
}
