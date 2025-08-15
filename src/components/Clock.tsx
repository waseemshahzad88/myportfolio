"use client";

import { useState, useEffect } from "react";
import waseemImage from "../assets/images/waseem.jpg";

const Clock = () => {
  const [time, setTime] = useState<Date | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTime(new Date());

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Don't render until mounted to prevent hydration mismatch
  if (!mounted || !time) {
    return (
      <div className="flex justify-center items-center">
        <div className="relative w-64 h-64 bg-gradient-to-br from-slate-800 to-gray-900 rounded-full border-4 border-blue-500/30 shadow-2xl">
          <div
            className="absolute inset-0 rounded-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${waseemImage.src})`,
            }}
          ></div>

          {/* Overlay for better visibility */}
          <div className="absolute inset-0 rounded-full bg-black/40"></div>
          <div className="w-full h-full rounded-full flex items-center justify-center">
            <div className="text-white text-lg">Loading...</div>
          </div>
        </div>
      </div>
    );
  }

  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secondDegrees = (seconds / 60) * 360;
  const minuteDegrees = ((minutes + seconds / 60) / 60) * 360;
  const hourDegrees = ((hours + minutes / 60) / 12) * 360;

  return (
    <div className="flex justify-center items-center">
      <div className="relative w-64 h-64 bg-gradient-to-br from-slate-800 to-gray-900 rounded-full border-4 border-blue-500/30 shadow-2xl">
        {/* Clock face */}
        <div
          className="absolute inset-0 rounded-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${waseemImage.src})`,
          }}
        ></div>

        {/* Overlay for better visibility */}
        <div className="absolute inset-0 rounded-full bg-black/40"></div>

        {/* Clock numbers */}
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x = 120 + 100 * Math.cos(angle);
          const y = 120 + 100 * Math.sin(angle);
          const number = i === 0 ? 12 : i;

          return (
            <div
              key={i}
              className="absolute text-white font-bold text-lg select-none"
              style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {number}
            </div>
          );
        })}

        {/* Hour hand */}
        <div
          className="absolute w-2 h-20 bg-blue-400 rounded-full origin-bottom"
          style={{
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -100%) rotate(${hourDegrees}deg)`,
            transformOrigin: "bottom center",
          }}
        />

        {/* Minute hand */}
        <div
          className="absolute w-1.5 h-28 bg-indigo-400 rounded-full origin-bottom"
          style={{
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -100%) rotate(${minuteDegrees}deg)`,
            transformOrigin: "bottom center",
          }}
        />

        {/* Second hand */}
        <div
          className="absolute w-1 h-32 bg-red-400 rounded-full origin-bottom"
          style={{
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -100%) rotate(${secondDegrees}deg)`,
            transformOrigin: "bottom center",
          }}
        />

        {/* Center dot */}
        <div className="absolute w-4 h-4 bg-white rounded-full left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 shadow-lg"></div>

        {/* Digital time display */}
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="text-white text-sm font-mono bg-slate-800/80 px-3 py-1 rounded-lg backdrop-blur-sm">
            {time.toLocaleTimeString()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clock;
