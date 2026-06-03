import { SystemLog } from '../types';
import { Terminal, Trash2, Ban, ShieldCheck, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ExecutionLogProps {
  logs: SystemLog[];
  onClearLogs: () => void;
}

export default function ExecutionLog({ logs, onClearLogs }: ExecutionLogProps) {
  return (
    <div 
      id="execution-log-container" 
      className="bg-white/5 border border-white/10 rounded-2xl p-5 shadow-2xl flex flex-col h-[320px] lg:h-[360px] backdrop-blur-sm"
    >
      <div 
        id="execution-log-header" 
        className="flex items-center justify-between border-b border-white/10 pb-3 mb-3 shrink-0"
      >
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-red-950/20 border border-red-800/30 text-red-400 rounded-lg">
            <Terminal size={16} />
          </div>
          <div>
            <h3 className="font-sans font-semibold text-sm text-neutral-100 tracking-tight">Execution logs ("X" Mark Log)</h3>
            <p className="font-mono text-[10px] text-white/40">Real-time status stream of cleardown activity</p>
          </div>
        </div>

        <button
          id="btn-clear-logs"
          onClick={onClearLogs}
          disabled={logs.length === 0}
          className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-white/60 hover:text-white hover:bg-white/10 rounded-md border border-white/10 transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
        >
          <Trash2 size={12} />
          Clear
        </button>
      </div>

      <div 
        id="execution-log-scroller" 
        className="flex-1 overflow-y-auto pr-1 space-y-2 scrollbar-thin scrollbar-thumb-white/10"
      >
        <AnimatePresence initial={false}>
          {logs.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center h-full text-center py-6"
            >
              <Cpu size={24} className="text-white/20 mb-2 animate-pulse" />
              <p className="font-mono text-xs text-white/40">System idle. Ready to record triggers...</p>
              <p className="font-sans text-[10px] text-white/30 mt-1">Tap the translucent FAB on the phone mock space to test</p>
            </motion.div>
          ) : (
            logs.map((log) => {
              // Icon selector
              let logIcon = <Terminal size={12} className="text-white/40" />;
              let logBg = "bg-white/5 text-white/60 border-white/5";
              let textClass = "text-white/70";

              if (log.type === 'clear') {
                logIcon = <Ban size={12} className="text-pink-400" />;
                logBg = "bg-pink-950/20 text-pink-400 border-pink-900/30";
                textClass = "text-pink-100/90";
              } else if (log.type === 'kill') {
                logIcon = <Cpu size={12} className="text-amber-400" />;
                logBg = "bg-amber-950/20 text-amber-400 border-amber-900/30";
                textClass = "text-amber-100/90";
              } else if (log.type === 'success') {
                logIcon = <ShieldCheck size={12} className="text-emerald-400" />;
                logBg = "bg-emerald-950/20 text-emerald-400 border-emerald-900/30";
                textClass = "text-emerald-100/90 font-semibold";
              }

              return (
                <motion.div
                  id={`log-entry-${log.id}`}
                  key={log.id}
                  initial={{ opacity: 0, x: -6, y: -4 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  className={`flex gap-2.5 items-start p-2 border rounded-lg transition-colors ${logBg}`}
                >
                  <span className="font-mono text-[9px] text-white/30 select-none pt-0.5 shrink-0">
                    {log.timestamp}
                  </span>
                  
                  <div className="p-1 rounded bg-black/40 shrink-0 border border-white/5 mt-0.5">
                    {logIcon}
                  </div>

                  <p className={`font-mono text-[11px] ${textClass} leading-relaxed break-all`}>
                    {log.message}
                  </p>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
