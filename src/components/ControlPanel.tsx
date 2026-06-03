import { AppItem, NotificationItem, FabConfig } from '../types';
import { 
  Settings, Plus, Volume2, VolumeX, Sparkles, Sliders, PlayCircle, RotateCcw, MonitorPlay
} from 'lucide-react';
import { playTap } from '../utils/audio';

interface ControlPanelProps {
  fabConfig: FabConfig;
  onUpdateConfig: (config: Partial<FabConfig>) => void;
  onAddRandomNotif: () => void;
  onAddRandomApp: () => void;
  onRestoreDefaults: () => void;
  totalNotifsCount: number;
  totalAppsCount: number;
  notificationsEnabled: boolean;
  onToggleNotificationsEnabled: (enabled: boolean) => void;
}

export default function ControlPanel({
  fabConfig,
  onUpdateConfig,
  onAddRandomNotif,
  onAddRandomApp,
  onRestoreDefaults,
  totalNotifsCount,
  totalAppsCount,
  notificationsEnabled,
  onToggleNotificationsEnabled
}: ControlPanelProps) {

  const triggerTap = () => {
    playTap(fabConfig.enableSound);
  };

  return (
    <div id="control-panel-container" className="space-y-6">
      
      {/* 1. SEED DATA GENERATOR TRIGGER CARD */}
      <div id="injector-controls-card" className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm shadow-2xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-emerald-400">
            <PlayCircle size={16} />
          </div>
          <div>
            <h3 className="font-sans font-semibold text-sm text-neutral-100 tracking-tight">Launcher Sandbox</h3>
            <p className="text-[10px] text-white/40 font-mono">Inject processes & alert notifications</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            id="btn-inject-random-notif"
            onClick={() => { triggerTap(); onAddRandomNotif(); }}
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-indigo-950/20 border border-indigo-900/40 text-indigo-300 text-xs font-medium rounded-xl hover:bg-indigo-900/40 hover:border-indigo-800/40 transition active:scale-95 cursor-pointer"
          >
            <Plus size={14} />
            Spawn Alert
          </button>
          
          <button
            id="btn-inject-random-app"
            onClick={() => { triggerTap(); onAddRandomApp(); }}
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-amber-950/20 border border-amber-900/40 text-amber-300 text-xs font-medium rounded-xl hover:bg-amber-900/40 hover:border-amber-800/40 transition active:scale-95 cursor-pointer"
          >
            <Plus size={14} />
            Open Heavy App
          </button>
        </div>

        {/* Current system weight state */}
        <div id="stats-summary-bar" className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-1 divide-x divide-white/10 text-center text-xs font-sans">
          <div>
            <p className="text-[10px] text-white/40">Alerts Pending</p>
            <p className="font-semibold text-neutral-200 mt-0.5">{totalNotifsCount}</p>
          </div>
          <div>
            <p className="text-[10px] text-white/40">Active Tasks</p>
            <p className="font-semibold text-neutral-200 mt-0.5">{totalAppsCount}</p>
          </div>
          <div>
            <p className="text-[10px] text-white/40">System State</p>
            <p className={`font-semibold mt-0.5 p-0.5 rounded text-[10px] ${
              totalNotifsCount + totalAppsCount > 8 
                ? 'text-red-400 bg-red-950/20' 
                : totalNotifsCount + totalAppsCount > 4
                ? 'text-yellow-400 bg-yellow-950/10'
                : 'text-emerald-400 bg-emerald-950/15'
            }`}>
              {totalNotifsCount + totalAppsCount > 8 ? 'Strained' : totalNotifsCount + totalAppsCount > 4 ? 'Moderate' : 'Healthy'}
            </p>
          </div>
        </div>

        {/* Toggle Notification Feed manually */}
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 font-sans">
            <div className={`w-2 h-2 rounded-full transition-all duration-300 ${notificationsEnabled ? 'bg-indigo-400 animate-pulse shadow-[0_0_8px_rgba(99,102,241,0.5)]' : 'bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.5)]'}`} />
            <span className="text-white/60 font-medium font-sans">Notification Stream</span>
          </div>
          <button
            id="btn-toggle-notif-feed"
            onClick={() => { triggerTap(); onToggleNotificationsEnabled(!notificationsEnabled); }}
            className={`px-3 py-1.5 text-[10px] font-bold tracking-wider uppercase rounded-xl border transition-all duration-200 cursor-pointer ${
              notificationsEnabled
                ? 'bg-indigo-950/20 text-indigo-300 border-indigo-900/40 hover:bg-indigo-900/40 hover:text-white'
                : 'bg-red-950/20 text-red-500 border-red-900/40 hover:bg-red-900/40 hover:text-white'
            }`}
          >
            {notificationsEnabled ? 'Active (On)' : 'Muted (DND)'}
          </button>
        </div>
      </div>

      {/* 2. CUSTOM FAB DESIGN ENGINE */}
      <div id="fab-customizer-card" className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm shadow-2xl">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/5 border border-white/10 rounded-lg text-indigo-400">
              <Settings size={16} />
            </div>
            <div>
              <h3 className="font-sans font-semibold text-sm text-neutral-100 tracking-tight">Android FAB Designer</h3>
              <p className="text-[10px] text-white/40 font-mono">Tune button physical aesthetics</p>
            </div>
          </div>

          <button
            id="btn-restore-defaults"
            onClick={() => { triggerTap(); onRestoreDefaults(); }}
            title="Reset to default Android style"
            className="p-1 px-2 border border-white/10 text-white/55 hover:text-white hover:bg-white/10 text-[10px] font-medium rounded transition flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw size={10} />
            Default
          </button>
        </div>

        <div className="space-y-4 text-xs font-sans">
          {/* Preset Theme Selection */}
          <div id="field-fab-preset">
            <label className="text-white/40 font-medium mb-1.5 block uppercase tracking-wider text-[10px]">Preset Material Themes</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'translucent-light', label: 'Frosted Glass (Light)' },
                { key: 'translucent-dark', label: 'Frosted Glass (Dark)' },
                { key: 'glass-cyan', label: 'Material Cyan-Neon' },
                { key: 'glass-amber', label: 'Sunset Amber' },
              ].map((style) => (
                <button
                  id={`btn-preset-theme-${style.key}`}
                  key={style.key}
                  onClick={() => {
                    onUpdateConfig({ 
                      customTheme: style.key as any,
                      // Automatically tweak some options matching theme defaults for beautiful aesthetics
                      opacity: style.key === 'translucent-light' ? 25 : style.key === 'translucent-dark' ? 35 : 70,
                      blurAmount: style.key.includes('translucent') ? 12 : 8
                    });
                    playTap(fabConfig.enableSound);
                  }}
                  className={`p-2 font-medium rounded-lg text-left transition truncate border text-[10.5px] cursor-pointer ${
                    fabConfig.customTheme === style.key
                      ? 'bg-white/10 text-indigo-300 border-indigo-500/40 shadow-[0_0_12px_rgba(99,102,241,0.15)]'
                      : 'bg-white/5 text-white/50 border-white/5 hover:border-white/15'
                  }`}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Size Multiplier Selector */}
          <div id="field-fab-size">
            <label className="text-white/40 font-medium mb-1.5 block uppercase tracking-wider text-[10px]">FAB Size Scale</label>
            <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
              {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  id={`btn-size-select-${sz}`}
                  key={sz}
                  onClick={() => { onUpdateConfig({ size: sz }); playTap(fabConfig.enableSound); }}
                  className={`flex-1 py-1 rounded-md text-[10px] font-bold uppercase transition cursor-pointer ${
                    fabConfig.size === sz
                      ? 'bg-white/10 text-white shadow-sm border border-white/10'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Opacity Slider */}
          <div id="field-fab-opacity">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-white/40 font-medium">Button Opacity</label>
              <span className="font-mono text-white/90 font-semibold">{fabConfig.opacity}%</span>
            </div>
            <input
              id="slider-opacity"
              type="range"
              min="10"
              max="90"
              step="5"
              value={fabConfig.opacity}
              onChange={(e) => onUpdateConfig({ opacity: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-white/5 border border-white/5 rounded-lg outline-none"
            />
            <div className="flex justify-between text-[9px] text-white/30 font-mono mt-1">
              <span>Minimal Translucent (10%)</span>
              <span>Ultra Solid (90%)</span>
            </div>
          </div>

          {/* Backdrop Blur Slider */}
          <div id="field-fab-blur">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-white/40 font-medium">Frosted Glass Blur Strength</label>
              <span className="font-mono text-white/90 font-semibold">{fabConfig.blurAmount}px</span>
            </div>
            <input
              id="slider-blur"
              type="range"
              min="0"
              max="24"
              step="2"
              value={fabConfig.blurAmount}
              onChange={(e) => onUpdateConfig({ blurAmount: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-white/5 border border-white/5 rounded-lg outline-none"
            />
            <div className="flex justify-between text-[9px] text-white/30 font-mono mt-1">
              <span>Sharp Overlay (0px)</span>
              <span>Heavy Blur-Glass (24px)</span>
            </div>
          </div>

          {/* Border Glow Strength */}
          <div id="field-fab-border">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-white/40 font-medium">Bezel Highlight Border Stroke</label>
              <span className="font-mono text-white/90 font-semibold">{fabConfig.borderStrength}%</span>
            </div>
            <input
              id="slider-border"
              type="range"
              min="10"
              max="100"
              step="5"
              value={fabConfig.borderStrength}
              onChange={(e) => onUpdateConfig({ borderStrength: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-white/5 border border-white/5 rounded-lg outline-none"
            />
            <div className="flex justify-between text-[9px] text-white/30 font-mono mt-1">
              <span>Bezel Off (10%)</span>
              <span>Solid Highlight (100%)</span>
            </div>
          </div>

          {/* Sound, FX and Haptic feedback switches */}
          <div id="field-sound-toggles" className="pt-2 border-t border-white/10 grid grid-cols-2 gap-4">
            <div className="flex items-center justify-between col-span-1">
              <div>
                <span className="text-white/60 block font-medium">Haptic Click SFX</span>
                <span className="text-[9px] text-white/30 block leading-tight">Synthesized feedback</span>
              </div>
              <button
                id="btn-toggle-sound"
                onClick={() => onUpdateConfig({ enableSound: !fabConfig.enableSound })}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  fabConfig.enableSound
                    ? 'bg-indigo-950/20 text-indigo-300 border-indigo-900/40'
                    : 'bg-white/5 text-white/30 border-white/5'
                }`}
                title={fabConfig.enableSound ? "Mute audio" : "Unmute audio"}
              >
                {fabConfig.enableSound ? <Volume2 size={15} /> : <VolumeX size={15} />}
              </button>
            </div>

            <div className="flex items-center justify-between col-span-1">
              <div>
                <span className="text-white/60 block font-medium">Shadow Glow</span>
                <span className="text-[9px] text-white/30 block leading-tight">Material Depth</span>
              </div>
              <button
                id="btn-toggle-shadow"
                onClick={() => {
                  onUpdateConfig({ showShadow: !fabConfig.showShadow });
                  playTap(fabConfig.enableSound);
                }}
                className={`p-1.5 px-3 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
                  fabConfig.showShadow
                    ? 'bg-indigo-950/20 text-indigo-300 border-indigo-900/40'
                    : 'bg-white/5 text-white/30 border-white/5'
                }`}
              >
                {fabConfig.showShadow ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          {/* Cleardown Velocity Slider */}
          <div id="field-fab-speed" className="pt-2 border-t border-white/10">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-white/40 font-medium font-sans">Cleardown Sweep Anim Delay</label>
              <span className="font-mono text-white/90 font-semibold">{fabConfig.clearNotificationsSpeed}ms</span>
            </div>
            <input
              id="slider-clear-speed"
              type="range"
              min="50"
              max="500"
              step="50"
              value={fabConfig.clearNotificationsSpeed}
              onChange={(e) => onUpdateConfig({ clearNotificationsSpeed: parseInt(e.target.value) })}
              className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-white/5 border border-white/5 rounded-lg outline-none"
            />
            <div className="flex justify-between text-[9px] text-white/30 font-mono mt-1">
              <span>Instant (50ms)</span>
              <span>Smooth Stagger (500ms)</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
