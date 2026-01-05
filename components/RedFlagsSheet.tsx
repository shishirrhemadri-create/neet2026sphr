import React, { useMemo } from 'react';
import { X, AlertCircle, ArrowRight, BookOpen } from 'lucide-react';
import { UserProgress, RedFlagItem, Note } from '../types';
import { SYLLABUS } from '../constants';

interface RedFlagsSheetProps {
  progress: UserProgress;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (subtopicId: string, revisionLevel: string) => void;
}

const RedFlagsSheet: React.FC<RedFlagsSheetProps> = ({ progress, isOpen, onClose, onNavigate }) => {
  const redFlags = useMemo(() => {
    const list: RedFlagItem[] = [];
    
    // Flatten the data structure to find red flags
    SYLLABUS.forEach(subject => {
      subject.chapters.forEach(chapter => {
        chapter.subtopics.forEach(subtopic => {
          const subProgress = progress[subtopic.id];
          if (subProgress) {
            Object.entries(subProgress).forEach(([rLevel, notes]) => {
              (notes as Note[]).forEach(note => {
                if (note.flag === 'red') {
                  list.push({
                    note,
                    subtopicId: subtopic.id,
                    subtopicName: subtopic.title,
                    chapterName: chapter.title,
                    revisionLevel: rLevel
                  });
                }
              });
            });
          }
        });
      });
    });
    
    return list;
  }, [progress]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Sheet */}
      <div className="relative w-full max-w-2xl h-[85vh] bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col transform transition-transform duration-300 ease-out">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-red-50 rounded-t-2xl">
          <div className="flex items-center gap-3 text-red-700">
            <div className="bg-red-100 p-2 rounded-full">
              <AlertCircle size={24} />
            </div>
            <div>
              <h2 className="text-lg font-bold">Critical Issues</h2>
              <p className="text-xs text-red-600 opacity-80">{redFlags.length} active red flags</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-red-100 rounded-full text-red-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
          {redFlags.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <BookOpen size={48} className="mb-4 opacity-50" />
              <p className="text-lg font-medium">No red flags found</p>
              <p className="text-sm">Great job! Keep your concepts clear.</p>
            </div>
          ) : (
            redFlags.map((item) => (
              <div 
                key={`${item.note.id}`} 
                className="bg-white p-4 rounded-xl shadow-sm border border-red-100 hover:border-red-200 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide flex items-center gap-2">
                     <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                        {item.chapterName}
                     </span>
                  </div>
                  <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded-md">
                    {item.revisionLevel}
                  </span>
                </div>
                
                <h3 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                  {item.subtopicName}
                </h3>
                
                <div className="bg-red-50 p-3 rounded-lg border border-red-100 mb-3">
                  <p className="text-slate-800 text-sm leading-relaxed">{item.note.content}</p>
                </div>

                <div className="flex justify-end">
                    <button 
                        onClick={() => {
                            onNavigate(item.subtopicId, item.revisionLevel);
                            onClose();
                        }}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1 group-hover:underline"
                    >
                        Go to revision <ArrowRight size={14} />
                    </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default RedFlagsSheet;