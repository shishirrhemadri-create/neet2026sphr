import React, { useState, useEffect } from 'react';
import { Play, Pause, StopCircle, BarChart2, Clock, Calendar } from 'lucide-react';
import { CloudService } from '../services/cloudService';
import { StudySession, User } from '../types';
import { v4 as uuidv4 } from 'uuid';

const StudyTimer: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [currentSessionSeconds, setCurrentSessionSeconds] = useState(0);
  const [todayTotalSeconds, setTodayTotalSeconds] = useState(0);
  const [dailyStats, setDailyStats] = useState<{ date: string; hours: number }[]>([]);
  const [user, setUser] = useState<User | null>(null);

  // Load User & Stats on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('neet_tracker_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    loadStats();
  }, []);

  // Timer Interval
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRunning) {
      interval = setInterval(() => {
        setCurrentSessionSeconds((prev) => prev + 1);
        
        // Broadcast heartbeat every 5 seconds so friends see live status
        if (user && (currentSessionSeconds % 5 === 0)) {
           // Calculate start time if we haven't tracked it, roughly current time minus elapsed
           const startTime = Date.now() - (currentSessionSeconds * 1000);
           CloudService.updateStudyStatus(user.email, true, startTime);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, user, currentSessionSeconds]);

  // Handle status updates when start/stop
  useEffect(() => {
    if (user) {
      if (isRunning) {
        CloudService.updateStudyStatus(user.email, true, Date.now() - (currentSessionSeconds * 1000));
      } else {
        CloudService.updateStudyStatus(user.email, false);
      }
    }
  }, [isRunning, user]);

  const loadStats = async () => {
    const sessions = await CloudService.loadSessions();
    const stats: Record<string, number> = {};
    let todaySeconds = 0;
    
    // Get local date string for today "YYYY-MM-DD"
    const todayStr = new Date().toLocaleDateString('en-CA'); 

    sessions.forEach(s => {
      // Aggregate by date
      stats[s.date] = (stats[s.date] || 0) + s.durationSeconds;
      
      // Calculate today's total specifically
      if (s.date === todayStr) {
        todaySeconds += s.durationSeconds;
      }
    });

    setTodayTotalSeconds(todaySeconds);

    // Get last 7 days for the chart
    const sortedDates = Object.keys(stats).sort().slice(-7);
    setDailyStats(sortedDates.map(date => ({
      date: new Date(date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric' }),
      hours: +(stats[date] / 3600).toFixed(1)
    })));
  };

  const handleStop = async () => {
    if (currentSessionSeconds > 0) {
      const todayStr = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD format
      const session: StudySession = {
        id: uuidv4(),
        date: todayStr, 
        durationSeconds: currentSessionSeconds,
        timestamp: Date.now()
      };
      await CloudService.saveSession(session);
      setCurrentSessionSeconds(0);
      loadStats(); 
    }
    setIsRunning(false);
  };

  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-4 max-w-3xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between mb-2">
           <h2 className="text-xl font-bold flex items-center gap-2">
             <Clock className="text-indigo-200" /> Focus Timer
           </h2>
           <span className="text-xs bg-white/20 px-2 py-1 rounded-full font-medium">
             {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
           </span>
        </div>
        
        <div className="flex flex-col items-center justify-center py-8">
          <div className="text-6xl font-mono font-bold tracking-wider mb-2 tabular-nums">
            {formatTime(currentSessionSeconds)}
          </div>
          <p className="text-indigo-200 text-sm uppercase tracking-widest font-semibold">Current Session</p>
        </div>

        <div className="flex justify-center gap-6 mt-4">
            {!isRunning ? (
              <button 
                onClick={() => setIsRunning(true)}
                className="w-16 h-16 rounded-full bg-white text-indigo-600 flex items-center justify-center hover:bg-indigo-50 shadow-xl transition-transform active:scale-95"
              >
                <Play size={32} fill="currentColor" />
              </button>
            ) : (
              <button 
                onClick={() => setIsRunning(false)}
                className="w-16 h-16 rounded-full bg-yellow-400 text-yellow-900 flex items-center justify-center hover:bg-yellow-300 shadow-xl transition-transform active:scale-95"
              >
                <Pause size={32} fill="currentColor" />
              </button>
            )}
            <button 
              onClick={handleStop}
              className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-white/50 text-white flex items-center justify-center hover:bg-red-500/40 backdrop-blur-sm transition-transform active:scale-95"
              disabled={currentSessionSeconds === 0 && !isRunning}
            >
              <StopCircle size={32} />
            </button>
        </div>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-full text-green-600">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase">Study Time Today</p>
            <p className="text-2xl font-bold text-slate-800">
              {Math.floor(todayTotalSeconds / 3600)}h {Math.floor((todayTotalSeconds % 3600) / 60)}m
            </p>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-full text-purple-600">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-bold uppercase">Streak</p>
            <p className="text-2xl font-bold text-slate-800">
              {dailyStats.length > 0 ? 'Active' : 'Start Now'}
            </p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <BarChart2 className="text-slate-400" size={20} />
          <h3 className="font-bold text-slate-700">Daily Activity (Last 7 Days)</h3>
        </div>
        
        <div className="flex items-end justify-between h-40 gap-2">
            {dailyStats.length > 0 ? dailyStats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-2 w-full group">
                <div className="w-full relative h-full flex items-end">
                  <div 
                    className="w-full bg-indigo-500 rounded-t-md transition-all group-hover:bg-indigo-600"
                    style={{ height: `${Math.max(5, Math.min(stat.hours * 15, 100))}%` }}
                  ></div>
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                    {stat.hours} hrs
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 font-medium truncate w-full text-center">{stat.date}</span>
              </div>
            )) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                No history yet. Start studying!
              </div>
            )}
        </div>
      </div>

    </div>
  );
};

export default StudyTimer;