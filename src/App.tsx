/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { NotificationItem, AppItem, FabConfig, SystemLog } from './types';
import { 
  INITIAL_NOTIFICATIONS, 
  INITIAL_APPS, 
  RAND_NOTIFS, 
  RAND_APPS 
} from './utils/mockData';
import { playTap, playSweep, playSuccessChime } from './utils/audio';
import AndroidMockup from './components/AndroidMockup';
import ControlPanel from './components/ControlPanel';
import ExecutionLog from './components/ExecutionLog';
import { 
  Smartphone, ShieldAlert, Cpu, CheckCircle, Info, RefreshCw, Layers 
} from 'lucide-react';

export default function App() {
  // Primary collections for the simulator
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [apps, setApps] = useState<AppItem[]>(INITIAL_APPS);
  const [logs, setLogs] = useState<SystemLog[]>([]);

  // Simulation Status state
  const [systemState, setSystemState] = useState<'busy' | 'clearing' | 'clean'>('busy');

  // Whether notification feed is allowed to spawn updates (turned off/on)
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);

  // Custom clock string for phone status bar
  const [timeStr, setTimeStr] = useState('18:35');

  // FAB configurations with a premium translucent frosted layout by default
  const [fabConfig, setFabConfig] = useState<FabConfig>({
    blurAmount: 14,
    opacity: 35,
    size: 'lg',
    showShadow: true,
    borderStrength: 45,
    enableSound: true,
    clearNotificationsSpeed: 180,
    customTheme: 'translucent-light',
  });

  // Track live ticking timer matching human-readable time format
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours().toString().padStart(2, '0');
      let minutes = now.getMinutes().toString().padStart(2, '0');
      setTimeStr(`${hours}:${minutes}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Initialize introductory logs
  useEffect(() => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs([
      {
        id: 'log-init-1',
        timestamp,
        type: 'info',
        message: 'System Cleardown daemon initiated and listening for FAB triggers.',
      },
      {
        id: 'log-init-2',
        timestamp,
        type: 'info',
        message: `Status: ${INITIAL_NOTIFICATIONS.length} active notifications queued, ${INITIAL_APPS.length} user services open.`,
      }
    ]);
  }, []);

  const addLog = (type: 'info' | 'clear' | 'kill' | 'success', message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random()}`,
        timestamp,
        type,
        message,
      },
      ...prev,
    ]);
  };

  // Customizable FAB properties update handler
  const handleUpdateConfig = (val: Partial<FabConfig>) => {
    setFabConfig((prev) => ({ ...prev, ...val }));
  };

  // Turn off all notifications and clear/terminate all running background apps simultaneously!
  const handleClearAll = () => {
    if (systemState === 'clearing') return;

    setSystemState('clearing');
    playSweep(fabConfig.enableSound);

    const totalKilledApps = apps.filter(app => !app.isKilled).length;
    const totalNotifsCleared = notifications.length;
    const memorySavedMB = apps.filter(app => !app.isKilled).reduce((sum, app) => sum + app.ramUsage, 0);

    addLog('info', 'FAB Triggered [X Mark Command received]. Initializing total cleardown routine...');
    addLog('clear', 'Muted notification stream: Do Not Disturb Mode enabled automatically via FAB.');
    setNotificationsEnabled(false);

    // Smooth staggered clear effects
    setTimeout(() => {
      // Clear notifications list
      if (totalNotifsCleared > 0) {
        addLog('clear', `Dismissed all notifications in stack: cleared ${totalNotifsCleared} alert nodes.`);
        setNotifications([]);
      } else {
        addLog('info', 'Notification stack is already clean.');
      }

      // Kill running background apps
      if (totalKilledApps > 0) {
        apps.forEach(app => {
          if (!app.isKilled) {
            addLog('kill', `SIGTERM com.android.package [${app.packageName}] terminated. +${app.ramUsage}MB RAM freed.`);
          }
        });
        setApps((prev) => prev.map((app) => ({ ...app, isKilled: true })));
      } else {
        addLog('info', 'No user-launched active background apps to kill.');
      }

      // Finish routine
      setTimeout(() => {
        setSystemState('clean');
        playSuccessChime(fabConfig.enableSound);
        addLog(
          'success',
          `CLEARDOWN SUCCESS: Dismissed ${totalNotifsCleared} notifications, terminated ${totalKilledApps} system processes, reclaimed ${(memorySavedMB / 1024).toFixed(2)} GB memory.`
        );
      }, 300);

    }, fabConfig.clearNotificationsSpeed);
  };

  // Manual target clearing events (User swipes or taps individual small x buttons)
  const handleRemoveNotification = (id: string) => {
    const target = notifications.find(notif => notif.id === id);
    if (target) {
      addLog('clear', `User swiped notification: [${target.appName}] "${target.title}"`);
      setNotifications((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleKillApp = (id: string) => {
    const target = apps.find(app => app.id === id);
    if (target) {
      addLog('kill', `User halted tasks on active process: dismissed [${target.packageName}] (${target.ramUsage}MB)`);
      setApps((prev) =>
        prev.map((app) => (app.id === id ? { ...app, isKilled: true } : app))
      );
    }
  };

  const handleToggleNotificationsEnabled = (enabled: boolean) => {
    setNotificationsEnabled(enabled);
    if (enabled) {
      addLog('success', 'Manual Override: Notification feed stream has been enabled. Incoming alerts are active.');
    } else {
      addLog('clear', 'Manual Override: Notification feed stream has been turned OFF (Do Not Disturb activated).');
    }
  };

  // Randomized seeds inject handlers
  const handleAddRandomNotif = () => {
    if (!notificationsEnabled) {
      addLog('info', 'Blocked Alert Spawn: Notifications stream is currently disabled (DND Mode Active). Enable manually first.');
      return;
    }
    const randomSeed = RAND_NOTIFS[Math.floor(Math.random() * RAND_NOTIFS.length)];
    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      appName: randomSeed.appName,
      packageName: randomSeed.packageName,
      title: randomSeed.title,
      content: randomSeed.content,
      timestamp: 'Just now',
      importance: randomSeed.importance as any,
      iconColor: randomSeed.iconColor,
    };
    
    setNotifications((prev) => [newNotif, ...prev]);
    if (systemState === 'clean') {
      setSystemState('busy');
    }
    addLog('info', `Inbound alerting hook generated: package:${randomSeed.packageName}`);
  };

  const handleAddRandomApp = () => {
    const randomSeed = RAND_APPS[Math.floor(Math.random() * RAND_APPS.length)];
    const newApp: AppItem = {
      id: `app-${Date.now()}`,
      name: randomSeed.name,
      packageName: randomSeed.packageName,
      ramUsage: randomSeed.ramUsage,
      cpuUsage: randomSeed.cpuUsage,
      category: randomSeed.category as any,
      iconColor: randomSeed.iconColor,
      isKilled: false,
    };

    setApps((prev) => [newApp, ...prev.filter((a) => a.packageName !== newApp.packageName)]);
    if (systemState === 'clean') {
      setSystemState('busy');
    }
    addLog('info', `Background application session loaded: namespace:${randomSeed.packageName}`);
  };

  // Reset simulator to beginning
  const handleRestoreDefaults = () => {
    setNotifications(INITIAL_NOTIFICATIONS);
    setApps(INITIAL_APPS.map((a) => ({ ...a, isKilled: false })));
    setSystemState('busy');
    setNotificationsEnabled(true);
    setFabConfig({
      blurAmount: 14,
      opacity: 35,
      size: 'lg',
      showShadow: true,
      borderStrength: 45,
      enableSound: true,
      clearNotificationsSpeed: 180,
      customTheme: 'translucent-light',
    });
    addLog('info', 'Simulator parameters restored to system default Material templates.');
  };

  // Statistics summaries
  const runningAppsCount = apps.filter(app => !app.isKilled).length;
  const pendingNotifsCount = notifications.length;

  return (
    <div id="app-root-container" className="min-h-screen bg-[#050508] text-white py-10 px-4 sm:px-12 selection:bg-indigo-500/30 selection:text-white flex flex-col justify-between relative overflow-hidden">
      
      {/* Absolute background mesh from Immersive UI */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-transparent to-purple-950/30 pointer-events-none" />

      {/* Main Core View Area */}
      <main id="main-content" className="relative z-10 flex-1 max-w-6xl w-full mx-auto flex flex-col justify-center">
        
        {/* Header Branding section modeled from Immersive UI */}
        <header id="app-visual-header" className="flex flex-col md:flex-row md:items-center justify-between pb-8 mb-8 border-b border-white/10 pt-2 gap-4">
          <div className="flex flex-col text-center md:text-left">
            <h1 className="text-4xl font-extralight tracking-tight text-white/90">
              System <span className="font-semibold text-indigo-300">Overview</span>
            </h1>
            <p className="text-xs uppercase tracking-widest text-indigo-400/70 mt-1.5">
              Resource Manager &bull; Utility v4.2.0
            </p>
          </div>

          <div id="global-status-badge" className="flex gap-4 items-center justify-center bg-white/5 border border-white/10 rounded-2xl p-4 md:px-6 backdrop-blur-md">
            <div className="text-right flex flex-col justify-center">
              <span className="text-[10px] text-white/40 font-semibold block uppercase tracking-widest">Device RAM reclaimed</span>
              <p className="text-lg font-mono font-bold text-indigo-300 block tracking-tight">
                {systemState === 'clean' ? '4.67' : '0.00'} <span className="text-xs font-normal text-white/30">GB</span>
              </p>
            </div>
            
            <div className="flex items-center space-x-4 text-white/40 font-mono text-xs border-l border-white/10 pl-4">
              <span>24&deg;C</span>
              <span>{timeStr}</span>
              <div className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${systemState === 'clean' ? 'w-1/4 bg-indigo-500' : 'w-3/4 bg-rose-500'}`} 
                />
              </div>
            </div>

            <div className={`p-2 rounded-xl border ${
              systemState === 'clean' 
                ? 'bg-emerald-950/20 text-emerald-400 border-emerald-900/40' 
                : systemState === 'clearing'
                ? 'bg-amber-950/15 text-amber-400 border-amber-900/30'
                : 'bg-white/10 text-white/60 border-white/10'
            }`}>
              <Cpu size={16} className={systemState === 'clearing' ? 'animate-spin' : ''} />
            </div>
          </div>
        </header>

        {/* Responsive Grid Layout */}
        <section id="simulator-interactive-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (Controls & Detailed Logging) */}
          <div id="controls-column" className="lg:col-span-7 space-y-6">
            
            {/* Modular Customizer and Sandbox Generators */}
            <ControlPanel
              fabConfig={fabConfig}
              onUpdateConfig={handleUpdateConfig}
              onAddRandomNotif={handleAddRandomNotif}
              onAddRandomApp={handleAddRandomApp}
              onRestoreDefaults={handleRestoreDefaults}
              totalNotifsCount={pendingNotifsCount}
              totalAppsCount={runningAppsCount}
              notificationsEnabled={notificationsEnabled}
              onToggleNotificationsEnabled={handleToggleNotificationsEnabled}
            />

            {/* Retro execution "X" log */}
            <ExecutionLog
              logs={logs}
              onClearLogs={() => setLogs([])}
            />
          </div>

          {/* Right Column (High Fidelity Phone Simulator Workspace with Translucent Custom FAB) */}
          <div id="phone-visual-column" className="lg:col-span-5 flex justify-center sticky top-4">
            <AndroidMockup
              notifications={notifications}
              apps={apps}
              fabConfig={fabConfig}
              onClearAll={handleClearAll}
              onRemoveNotification={handleRemoveNotification}
              onKillApp={handleKillApp}
              systemState={systemState}
              timeStr={timeStr}
              notificationsEnabled={notificationsEnabled}
              onToggleNotificationsEnabled={handleToggleNotificationsEnabled}
            />
          </div>

        </section>
      </main>

      {/* Humble Minimalist Footer */}
      <footer id="app-footer" className="text-center text-xs text-neutral-600 mt-16 pt-6 border-t border-neutral-900 font-mono select-none">
        <p>Interactive Android Floating Action Button Simulator & Bezel Spec • Handcrafted in Google AI Studio </p>
      </footer>
    </div>
  );
}
