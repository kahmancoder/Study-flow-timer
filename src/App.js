import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

function App() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [flowState, setFlowState] = useState("calm");
  const [totalTime] = useState(25 * 60);

  const flowStates = {
    calm: {
      bg: "from-slate-900 via-blue-950 to-slate-900",
      color: "text-blue-400",
      glow: "shadow-blue-500/20",
      accent: "from-blue-500 to-cyan-500",
      name: "Démarrage calme",
      particles: "bg-blue-400/10",
    },
    focused: {
      bg: "from-slate-900 via-purple-950 to-slate-900",
      color: "text-purple-400",
      glow: "shadow-purple-500/20",
      accent: "from-purple-500 to-pink-500",
      name: "Focus actif",
      particles: "bg-purple-400/10",
    },
    deep: {
      bg: "from-slate-900 via-indigo-950 to-slate-900",
      color: "text-indigo-400",
      glow: "shadow-indigo-500/30",
      accent: "from-indigo-500 to-purple-600",
      name: "Flow profond",
      particles: "bg-indigo-400/10",
    },
  };

  useEffect(() => {
    let interval = null;

    if (isActive) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false);
            return;
          }
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds]);

  useEffect(() => {
    const elapsed = totalTime - (minutes * 60 + seconds);
    const progress = elapsed / totalTime;

    if (progress < 0.3) {
      setFlowState("calm");
    } else if (progress < 0.7) {
      setFlowState("focused");
    } else {
      setFlowState("deep");
    }
  }, [minutes, seconds, totalTime]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setIsActive(false);
    setMinutes(25);
    setSeconds(0);
    setFlowState("calm");
  };

  const progress = ((totalTime - (minutes * 60 + seconds)) / totalTime) * 100;

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${flowStates[flowState].bg} flex items-center justify-center p-8 transition-all duration-2000 relative overflow-hidden`}
    >
      {/* Particules d'ambiance */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute rounded-full ${flowStates[flowState].particles} blur-xl transition-colors duration-2000`}
            style={{
              width: `${Math.random() * 300 + 100}px`,
              height: `${Math.random() * 300 + 100}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${
                Math.random() * 20 + 10
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        <div
          className={`bg-slate-800/40 backdrop-blur-xl rounded-3xl p-12 shadow-2xl ${flowStates[flowState].glow} border border-slate-700/50 transition-all duration-2000`}
        >
          <div className="text-center mb-12">
            <h1
              className={`text-4xl font-bold ${flowStates[flowState].color} mb-3 transition-colors duration-2000`}
            >
              Study Flow Timer
            </h1>
            <p className="text-slate-400 text-lg">
              {flowStates[flowState].name}
            </p>
          </div>

          <div className="relative mb-12">
            <svg className="w-full h-96" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="#1e293b"
                strokeWidth="12"
              />
              <defs>
                <linearGradient
                  id="progressGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" className={flowStates[flowState].color} />
                  <stop
                    offset="100%"
                    className={flowStates[flowState].color}
                    style={{ stopOpacity: 0.6 }}
                  />
                </linearGradient>
              </defs>
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 90}`}
                strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
                transform="rotate(-90 100 100)"
                className="transition-all duration-300 drop-shadow-lg"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div
                  className={`text-8xl font-bold ${flowStates[flowState].color} transition-colors duration-2000 drop-shadow-2xl`}
                >
                  {String(minutes).padStart(2, "0")}:
                  {String(seconds).padStart(2, "0")}
                </div>
                <div className="text-slate-400 mt-4 text-xl">
                  {Math.round(progress)}% complété
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-6 justify-center items-center">
            <button
              onClick={toggle}
              className={`bg-gradient-to-r ${flowStates[flowState].accent} hover:opacity-90 rounded-full p-8 shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95`}
            >
              {isActive ? (
                <Pause size={40} className="text-white" />
              ) : (
                <Play size={40} className="text-white ml-1" />
              )}
            </button>
            <button
              onClick={reset}
              className="text-slate-400 hover:text-slate-200 bg-slate-700/50 hover:bg-slate-600/50 backdrop-blur rounded-full p-8 shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 border border-slate-600/30"
            >
              <RotateCcw size={36} />
            </button>
          </div>

          <div className="mt-12 flex justify-center gap-3">
            {Object.entries(flowStates).map(([key, state]) => (
              <div
                key={key}
                className={`h-3 rounded-full transition-all duration-1000 ${
                  flowState === key
                    ? `w-24 bg-gradient-to-r ${state.accent} shadow-lg`
                    : "w-16 bg-slate-700"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 text-center text-slate-400">
          <p className="text-lg">L'ambiance évolue avec votre progression</p>
          <p className="text-sm mt-2 text-slate-500">
            Restez concentré, vous êtes en flow 🌊
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
