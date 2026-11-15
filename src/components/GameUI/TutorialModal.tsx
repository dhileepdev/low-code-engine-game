import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Code2, Cpu, HelpCircle, Layers, Move, Sparkles, X, Zap } from 'lucide-react';

interface TutorialModalProps {
  onClose: () => void;
}

interface Step {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  content: React.ReactNode;
}

export const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps: Step[] = [
    {
      title: 'Welcome to PuzzleCraft 3D',
      subtitle: '100% Offline 3D Puzzle Builder & Game Engine',
      icon: <Cpu className="w-8 h-8 text-indigo-400" />,
      content: (
        <div className="space-y-3 text-xs text-slate-300 leading-relaxed text-left">
          <p>
            Welcome to <strong className="text-white">PuzzleCraft 3D</strong>! This application allows you to play intricate 3D puzzles, build your own custom levels, and wire visual low-code logic rules—completely offline without an internet connection.
          </p>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="text-[11px] text-slate-300">
              No coding experience required! Use visual triggers and actions to build lasers, portals, and pressure mechanics.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: 'Movement & Controls',
      subtitle: 'Navigate the 3D Playfield',
      icon: <Move className="w-8 h-8 text-sky-400" />,
      content: (
        <div className="space-y-3 text-xs text-slate-300 leading-relaxed text-left">
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-bold text-white block mb-1">WASD / Arrow Keys</span>
              <span className="text-slate-400">Move character North, East, South, West across tiles.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-bold text-white block mb-1">Spacebar / Rotate</span>
              <span className="text-slate-400">Rotate reflector mirrors by 90° when standing on or near them.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-bold text-white block mb-1">Ctrl + Z / Undo</span>
              <span className="text-slate-400">Revert your previous move instantly with the history stack.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="font-bold text-white block mb-1">R Key / Reset</span>
              <span className="text-slate-400">Restart the current puzzle from the beginning.</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Interactive 3D Props',
      subtitle: 'Lasers, Mirrors, Cubes & Locks',
      icon: <Layers className="w-8 h-8 text-purple-400" />,
      content: (
        <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed text-left">
          <ul className="space-y-2 text-[11px]">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400 mt-1 shrink-0" />
              <span><strong className="text-white">Laser Emitters & Mirrors:</strong> Rotate diagonal mirrors to redirect high-energy beams onto optical sensors.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 mt-1 shrink-0" />
              <span><strong className="text-white">Push Cubes:</strong> Push quantum blocks onto pressure plates to hold down switches.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 mt-1 shrink-0" />
              <span><strong className="text-white">Key Runes & Lock Gates:</strong> Collect Crimson, Azure, or Gold keys to open color-matched barriers.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 mt-1 shrink-0" />
              <span><strong className="text-white">Ice Tiles:</strong> Frictionless ice surfaces that slide the player until striking an obstacle!</span>
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: 'Low-Code Visual Rules',
      subtitle: 'Connect Triggers to Actions',
      icon: <Zap className="w-8 h-8 text-amber-400" />,
      content: (
        <div className="space-y-3 text-xs text-slate-300 leading-relaxed text-left">
          <p>
            Click the <strong className="text-purple-300">Rules</strong> button in the Top HUD to open the Low-Code Rule Builder:
          </p>
          <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-800 space-y-1.5 text-[11px]">
            <div className="text-amber-300 font-mono font-bold">1. IF TRIGGER: Pressure Plate Compressed</div>
            <div className="text-indigo-300 font-mono font-bold">2. AND CONDITION: 2 Gems Collected</div>
            <div className="text-emerald-300 font-mono font-bold">3. THEN ACTION: Open Exit Security Gate</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Level Forge & Offline Export',
      subtitle: 'Build & Share Custom Puzzles',
      icon: <Code2 className="w-8 h-8 text-emerald-400" />,
      content: (
        <div className="space-y-3 text-xs text-slate-300 leading-relaxed text-left">
          <p>
            Click <strong className="text-amber-400">Edit Level</strong> to enter 3D Editor mode. Place tiles, props, and hazards directly on the grid using raycasting!
          </p>
          <p>
            You can export your custom levels as downloadable <strong className="text-indigo-300">.json</strong> files or import levels created by others!
          </p>
        </div>
      ),
    },
  ];

  const step = steps[currentStep];

  const handleFinish = () => {
    localStorage.setItem('puzzlecraft_has_seen_tutorial', 'true');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden">
        {/* Close Button */}
        <button
          onClick={handleFinish}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Header */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner">
              {step.icon}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">
                Step {currentStep + 1} of {steps.length}
              </span>
              <h2 className="text-xl font-bold text-white tracking-wide">{step.title}</h2>
              <p className="text-xs text-slate-400">{step.subtitle}</p>
            </div>
          </div>

          {/* Step Content */}
          <div className="min-h-[140px] my-2">{step.content}</div>
        </div>

        {/* Footer Controls */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3 mt-4">
          {/* Progress Dots */}
          <div className="flex items-center gap-1.5">
            {steps.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentStep ? 'w-6 bg-indigo-500' : 'w-1.5 bg-slate-700'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
            )}

            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="flex items-center gap-1 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow transition"
              >
                Next <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="flex items-center gap-1 px-5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow transition"
              >
                <Check className="w-4 h-4" /> Start Playing
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
