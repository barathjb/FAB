/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AndroidPhone } from "./components/AndroidPhone";
import { Sparkles, MessageSquare, BellOff, Info, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans flex flex-col justify-between select-none overflow-x-hidden relative">
      
      {/* Dynamic Background Flare */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#4f46e5]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#6366f1]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 md:py-16 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 z-10">
        
        {/* Left Editorial Column describing the Craft and Interactive Elements */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex-1 max-w-lg text-center lg:text-left flex flex-col gap-6"
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-900/40 border border-indigo-700/50 rounded-full text-indigo-400 text-xs font-mono font-medium tracking-wide self-center lg:self-start">
            <Sparkles className="w-3.5 h-3.5" />
            Material Design 3 (M3)
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-none">
            Notification Toggle <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Floating FAB</span>
          </h1>

          {/* Description */}
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
            This interactive simulator showcases a native Android-style Floating Action Button (FAB) designed to clear all running background apps and turn off all incoming notification alerts instantly.
          </p>

          {/* Interactive Guide Specs Card */}
          <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex flex-col gap-3 text-left">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5 font-mono">
              <Info className="w-4 h-4 text-indigo-400" />
              Interactive Touchpoints
            </h3>
            
            <div className="grid grid-cols-1 gap-3.5 text-xs text-neutral-400">
              <div className="flex gap-2.5 items-start">
                <div className="w-5 h-5 rounded-md bg-neutral-800 border border-neutral-700/50 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-neutral-200">The Power FAB:</strong> Tap the translucent circle FAB in the bottom-right corner of the phone. It immediately swipes all background apps out of RAM and shuts off notifications.
                </p>
              </div>
              
              <div className="flex gap-2.5 items-start">
                <div className="w-5 h-5 rounded-md bg-neutral-800 border border-neutral-700/50 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-neutral-200">Cycle testing:</strong> Restore background apps or toggle the notifications back <strong className="text-indigo-400">ON</strong> using the dashboard buttons to trigger more simulated messages.
                </p>
              </div>

              <div className="flex gap-2.5 items-start">
                <div className="w-5 h-5 rounded-md bg-neutral-800 border border-neutral-700/50 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-neutral-200">OS Gestures:</strong> Real-time swiping mechanics let you drag-to-dismiss heads-up banners to the left or right!
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Phone Mock Case Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="relative shrink-0 flex items-center justify-center filter drop-shadow-[0_25px_25px_rgba(0,0,0,0.6)]"
        >
          <AndroidPhone />
        </motion.div>

      </main>

      {/* Footer Design Credits and Tech Specs */}
      <footer className="w-full max-w-7xl mx-auto px-4 py-6 border-t border-neutral-900/60 flex flex-col md:flex-row items-center justify-between text-2xs font-mono text-neutral-500 gap-4 mt-8 z-10">
        <span>&copy; Android M3 Floating FAB Demonstration</span>
        <span>Crafted using React &bull; Motion &bull; Tailwind CSS</span>
      </footer>

    </div>
  );
}

