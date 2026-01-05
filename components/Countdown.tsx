import React, { useState, useEffect } from 'react';
import { differenceInSeconds } from 'date-fns';
import { Clock } from 'lucide-react';
import { NEET_DATE } from '../constants';

const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number } | null>(null);

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diffInSecs = Math.max(0, differenceInSeconds(NEET_DATE, now));

      const d = Math.floor(diffInSecs / (3600 * 24));
      const h = Math.floor((diffInSecs % (3600 * 24)) / 3600);
      const m = Math.floor((diffInSecs % 3600) / 60);
      const s = diffInSecs % 60;

      setTimeLeft({ d, h, m, s });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) return <div className="animate-pulse h-20 bg-slate-200 rounded-lg"></div>;

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-xl p-4 shadow-lg mb-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Clock size={100} />
      </div>
      <h2 className="text-sm uppercase tracking-wider font-medium text-blue-100 mb-2 flex items-center gap-2">
        <Clock size={16} /> NEET 2026 Countdown
      </h2>
      <div className="flex justify-between items-center text-center relative z-10">
        <div className="flex-1">
          <div className="text-2xl sm:text-4xl font-bold font-mono">{timeLeft.d}</div>
          <div className="text-xs sm:text-sm text-blue-200 uppercase">Days</div>
        </div>
        <div className="text-2xl font-light text-blue-300 pb-4">:</div>
        <div className="flex-1">
          <div className="text-2xl sm:text-4xl font-bold font-mono">{timeLeft.h.toString().padStart(2, '0')}</div>
          <div className="text-xs sm:text-sm text-blue-200 uppercase">Hours</div>
        </div>
        <div className="text-2xl font-light text-blue-300 pb-4">:</div>
        <div className="flex-1">
          <div className="text-2xl sm:text-4xl font-bold font-mono">{timeLeft.m.toString().padStart(2, '0')}</div>
          <div className="text-xs sm:text-sm text-blue-200 uppercase">Mins</div>
        </div>
        <div className="text-2xl font-light text-blue-300 pb-4">:</div>
        <div className="flex-1">
          <div className="text-2xl sm:text-4xl font-bold font-mono text-yellow-300">{timeLeft.s.toString().padStart(2, '0')}</div>
          <div className="text-xs sm:text-sm text-blue-200 uppercase">Secs</div>
        </div>
      </div>
    </div>
  );
};

export default Countdown;