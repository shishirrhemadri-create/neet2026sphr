import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Flag, LogOut, Info, AlertOctagon, LayoutGrid, ArrowLeft, Cloud, Check, BrainCircuit, Timer, Home, Users } from 'lucide-react';
import { User, SubTopic, UserProgress, FlagColor, Note, SubtopicProgress } from './types';
import { SYLLABUS, REVISION_LEVELS } from './constants';
import { CloudService } from './services/cloudService';
import Countdown from './components/Countdown';
import Dashboard from './components/Dashboard';
import RevisionView from './components/RevisionView';
import RedFlagsSheet from './components/RedFlagsSheet';
import StudyTimer from './components/StudyTimer';
import QuestionGenerator from './components/QuestionGenerator';
import FriendsSection from './components/FriendsSection';
import { v4 as uuidv4 } from 'uuid';

// --- Login Component ---
const LoginScreen: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <LayoutGrid size={40} />
        </div>
        <h1 className="text-2xl font-bold text-slate-800 mb-2">NEET 2026 Tracker</h1>
        <p className="text-slate-500 mb-8">Sign in to sync your progress across devices.</p>
        
        <button
          onClick={onLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 text-slate-700 font-medium py-3 px-4 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-all shadow-sm group"
        >
          <img 
            src="https://www.google.com/favicon.ico" 
            alt="Google" 
            className="w-5 h-5 opacity-80 group-hover:opacity-100" 
          />
          Continue with Google
        </button>
        <p className="mt-6 text-xs text-slate-400">
          By continuing, you agree to sync your study data to our secure cloud storage.
        </p>
      </div>
    </div>
  );
};

// --- Instructions Popup ---
const InstructionsPopup: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl transform transition-all scale-100">
        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Info className="text-blue-600" /> Welcome, Aspirant!
        </h2>
        <ul className="space-y-3 text-sm text-slate-600 mb-6">
          <li className="flex gap-2"><span className="font-bold text-blue-600">1.</span> <span className="font-semibold">Dashboard:</span> Track syllabus progress.</li>
          <li className="flex gap-2"><span className="font-bold text-blue-600">2.</span> <span className="font-semibold">Timer:</span> Track daily study hours. Resets daily.</li>
          <li className="flex gap-2"><span className="font-bold text-blue-600">3.</span> <span className="font-semibold">Practice:</span> AI-powered question generator (up to 50 q's).</li>
          <li className="flex gap-2"><span className="font-bold text-blue-600">4.</span> <span className="font-semibold">Friends:</span> Create groups and see live study status!</li>
          <li className="flex gap-2"><span className="font-bold text-blue-600">5.</span> <span className="font-semibold">Revisions:</span> Log notes and flag issues (R1-R5).</li>
          <li className="flex gap-2"><span className="font-bold text-red-600">!</span> Red Flags are collected in the alert section.</li>
        </ul>
        <button 
          onClick={onClose}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
        >
          Let's Crack NEET!
        </button>
      </div>
    </div>
  );
};

// --- Main App Logic ---

const MainApp: React.FC<{ user: User; onLogout: () => void }> = ({ user, onLogout }) => {
  const [currentSubtopic, setCurrentSubtopic] = useState<SubTopic | null>(null);
  const [currentRevisionLevel, setCurrentRevisionLevel] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgress>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [isRedFlagOpen, setIsRedFlagOpen] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  // Load Data
  useEffect(() => {
    const load = async () => {
      setIsSyncing(true);
      const data = await CloudService.loadProgress();
      setProgress(data);
      setIsSyncing(false);
    };
    load();
  }, []);

  // Save Data
  const updateProgress = async (newProgress: UserProgress) => {
    setProgress(newProgress);
    setIsSyncing(true);
    await CloudService.saveProgress(newProgress);
    setIsSyncing(false);
  };

  const handleAddNote = (subtopicId: string, level: string, text: string, flag: FlagColor) => {
    const newNote: Note = {
      id: uuidv4(),
      content: text,
      flag,
      timestamp: Date.now()
    };

    const updatedProgress = structuredClone(progress);
    if (!updatedProgress[subtopicId]) updatedProgress[subtopicId] = {};
    if (!updatedProgress[subtopicId][level]) updatedProgress[subtopicId][level] = [];
    
    updatedProgress[subtopicId][level].unshift(newNote); 
    updateProgress(updatedProgress);
  };

  const handleEditNote = (subtopicId: string, level: string, noteId: string, text: string, flag: FlagColor) => {
    const updatedProgress = structuredClone(progress);
    const notes = updatedProgress[subtopicId]?.[level] || [];
    const noteIndex = notes.findIndex(n => n.id === noteId);
    
    if (noteIndex > -1) {
      notes[noteIndex] = { ...notes[noteIndex], content: text, flag };
      updateProgress(updatedProgress);
    }
  };

  const handleDeleteNote = (subtopicId: string, level: string, noteId: string) => {
    const updatedProgress = structuredClone(progress);
    const notes = updatedProgress[subtopicId]?.[level] || [];
    updatedProgress[subtopicId][level] = notes.filter(n => n.id !== noteId);
    updateProgress(updatedProgress);
  };

  // Red flags count
  const redFlagCount = Object.values(progress).reduce((acc, sub) => {
    return acc + Object.values(sub as SubtopicProgress).reduce((acc2, notes) => {
      return acc2 + (notes as Note[]).filter(n => n.flag === 'red').length;
    }, 0);
  }, 0);

  // View: Revision Level Selection
  if (currentSubtopic && !currentRevisionLevel) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <header className="bg-white p-4 shadow-sm border-b flex items-center gap-3 sticky top-0 z-20">
          <button onClick={() => setCurrentSubtopic(null)} className="p-2 hover:bg-slate-100 rounded-full">
            <ArrowLeft size={20} className="text-slate-600"/>
          </button>
          <h1 className="font-bold text-lg text-slate-800 truncate">{currentSubtopic.title}</h1>
        </header>
        <main className="p-4 sm:p-6 flex-1 max-w-3xl mx-auto w-full overflow-y-auto">
           <p className="text-slate-500 mb-6 text-sm">Select a revision cycle to view or add notes.</p>
           <div className="grid gap-4">
             {REVISION_LEVELS.map((level) => {
                const notes = progress[currentSubtopic.id]?.[level] || [];
                const redCount = notes.filter(n => n.flag === 'red').length;
                return (
                  <button
                    key={level}
                    onClick={() => setCurrentRevisionLevel(level)}
                    className="flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        {level}
                      </div>
                      <div className="text-left">
                        <span className="font-semibold text-slate-700 block">Revision {level.substring(1)}</span>
                        <span className="text-xs text-slate-400">{notes.length} observations recorded</span>
                      </div>
                    </div>
                    {redCount > 0 && (
                      <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1">
                        <AlertOctagon size={12} /> {redCount} Issues
                      </span>
                    )}
                  </button>
                );
             })}
           </div>
        </main>
      </div>
    );
  }

  // View: Specific Revision Page
  if (currentSubtopic && currentRevisionLevel) {
    return (
      <RevisionView
        subtopicTitle={currentSubtopic.title}
        level={currentRevisionLevel}
        notes={progress[currentSubtopic.id]?.[currentRevisionLevel] || []}
        onBack={() => setCurrentRevisionLevel(null)}
        onAddNote={(text, flag) => handleAddNote(currentSubtopic.id, currentRevisionLevel, text, flag)}
        onEditNote={(id, text, flag) => handleEditNote(currentSubtopic.id, currentRevisionLevel, id, text, flag)}
        onDeleteNote={(id) => handleDeleteNote(currentSubtopic.id, currentRevisionLevel, id)}
      />
    );
  }

  // Main Layout
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 relative">
      {/* Instructions Modal */}
      {showInstructions && <InstructionsPopup onClose={() => setShowInstructions(false)} />}

      {/* Header */}
      <header className="bg-white sticky top-0 z-20 border-b border-slate-200 px-4 py-3 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">NEET</div>
          <span className="font-bold text-slate-800 tracking-tight hidden sm:inline">2026 Tracker</span>
        </div>
        <div className="flex items-center gap-3">
           <div className="flex flex-col items-end mr-1">
             <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
               {isSyncing ? (
                 <>
                  <Cloud size={12} className="animate-pulse text-blue-500" /> Syncing...
                 </>
               ) : (
                 <>
                  <Check size={12} className="text-green-500" /> Synced
                 </>
               )}
             </div>
           </div>
           
           <button onClick={() => setShowInstructions(true)} className="p-2 text-slate-500 hover:bg-slate-100 rounded-full" title="Instructions">
             <Info size={20} />
           </button>
           <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold border border-purple-200">
             {user.name[0]}
           </div>
           <button onClick={onLogout} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
             <LogOut size={18} />
           </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-24 w-full">
        <Routes>
            <Route path="/" element={
                <div className="p-4 max-w-3xl mx-auto">
                    <Countdown />
                    <Dashboard 
                        syllabus={SYLLABUS} 
                        userProgress={progress}
                        onSelectSubtopic={setCurrentSubtopic}
                    />
                </div>
            } />
            <Route path="/timer" element={<StudyTimer />} />
            <Route path="/practice" element={<QuestionGenerator />} />
            <Route path="/friends" element={<FriendsSection />} />
        </Routes>
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-40 pb-safe">
        <div className="max-w-3xl mx-auto flex items-center justify-between px-2">
           <button 
             className={`flex flex-col items-center justify-center p-3 flex-1 transition-colors ${location.pathname === '/' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
             onClick={() => navigate('/')}
           >
             <Home size={24} strokeWidth={location.pathname === '/' ? 2.5 : 2} />
             <span className="text-[10px] font-medium mt-1">Syllabus</span>
           </button>

           <button 
             className={`flex flex-col items-center justify-center p-3 flex-1 transition-colors ${location.pathname === '/timer' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
             onClick={() => navigate('/timer')}
           >
             <Timer size={24} strokeWidth={location.pathname === '/timer' ? 2.5 : 2} />
             <span className="text-[10px] font-medium mt-1">Timer</span>
           </button>

           <button 
             className={`flex flex-col items-center justify-center p-3 flex-1 transition-colors ${location.pathname === '/practice' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
             onClick={() => navigate('/practice')}
           >
             <BrainCircuit size={24} strokeWidth={location.pathname === '/practice' ? 2.5 : 2} />
             <span className="text-[10px] font-medium mt-1">Practice</span>
           </button>

           <button 
             className={`flex flex-col items-center justify-center p-3 flex-1 transition-colors ${location.pathname === '/friends' ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
             onClick={() => navigate('/friends')}
           >
             <Users size={24} strokeWidth={location.pathname === '/friends' ? 2.5 : 2} />
             <span className="text-[10px] font-medium mt-1">Friends</span>
           </button>
           
           <button 
             className={`flex flex-col items-center justify-center p-3 flex-1 transition-colors ${redFlagCount > 0 ? 'text-red-600 animate-pulse-slow' : 'text-slate-400 hover:text-slate-600'}`}
             onClick={() => setIsRedFlagOpen(true)}
           >
             <div className="relative">
               <Flag size={24} />
               {redFlagCount > 0 && (
                 <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 rounded-full min-w-[16px] h-4 flex items-center justify-center border-2 border-white">
                   {redFlagCount}
                 </span>
               )}
             </div>
             <span className="text-[10px] font-medium mt-1">Issues</span>
           </button>
        </div>
      </div>

      <RedFlagsSheet 
        progress={progress}
        isOpen={isRedFlagOpen}
        onClose={() => setIsRedFlagOpen(false)}
        onNavigate={(subId, rLevel) => {
           // Find subtopic object
           let sub: SubTopic | undefined;
           for(const s of SYLLABUS) {
             for(const c of s.chapters) {
               const found = c.subtopics.find(st => st.id === subId);
               if(found) { sub = found; break; }
             }
             if(sub) break;
           }
           if(sub) {
             setCurrentSubtopic(sub);
             setCurrentRevisionLevel(rLevel);
             setIsRedFlagOpen(false);
           }
        }}
      />
    </div>
  );
};

// --- Entry Point ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  // Check for existing session
  useEffect(() => {
    const storedUser = localStorage.getItem('neet_tracker_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = () => {
    // Simulate Google Login
    const mockUser: User = {
      id: 'google-uid-123',
      name: 'Student',
      email: 'student@gmail.com'
    };
    localStorage.setItem('neet_tracker_user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('neet_tracker_user');
    setUser(null);
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <HashRouter>
      <MainApp user={user} onLogout={handleLogout} />
    </HashRouter>
  );
}