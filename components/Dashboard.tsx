import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Book, Circle, CheckCircle2 } from 'lucide-react';
import { Subject, SubTopic, UserProgress, Note } from '../types';

interface DashboardProps {
  syllabus: Subject[];
  userProgress: UserProgress;
  onSelectSubtopic: (subtopic: SubTopic) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ syllabus, userProgress, onSelectSubtopic }) => {
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({
    'physics': true, 'chemistry': true, 'biology': true
  });
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  const toggleSubject = (id: string) => {
    setExpandedSubjects(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleChapter = (id: string) => {
    setExpandedChapters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getProgressCount = (subtopicId: string) => {
    const progress = userProgress[subtopicId];
    if (!progress) return 0;
    return Object.values(progress).reduce((acc, notes) => acc + (notes as Note[]).length, 0);
  };

  return (
    <div className="space-y-4 pb-20">
      {syllabus.map((subject) => (
        <div key={subject.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Subject Header */}
          <button 
            onClick={() => toggleSubject(subject.id)}
            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  subject.id === 'biology' ? 'bg-green-100 text-green-700' :
                  subject.id === 'physics' ? 'bg-blue-100 text-blue-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  <Book size={20} />
                </div>
                <h2 className="font-bold text-lg text-slate-800">{subject.title}</h2>
            </div>
            {expandedSubjects[subject.id] ? <ChevronDown size={20} className="text-slate-400"/> : <ChevronRight size={20} className="text-slate-400"/>}
          </button>

          {/* Chapters List */}
          {expandedSubjects[subject.id] && (
            <div className="border-t border-slate-100">
              {subject.chapters.map((chapter) => (
                <div key={chapter.id} className="border-b border-slate-50 last:border-0">
                  <button 
                    onClick={() => toggleChapter(chapter.id)}
                    className="w-full flex items-center justify-between p-3 pl-6 hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-700 text-sm">{chapter.title}</span>
                        {chapter.weightage && (
                          <span className="text-[10px] bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded font-bold" title="Estimated Weightage">
                            {chapter.weightage}%
                          </span>
                        )}
                    </div>
                    {expandedChapters[chapter.id] ? <ChevronDown size={16} className="text-slate-400"/> : <ChevronRight size={16} className="text-slate-400"/>}
                  </button>

                  {/* Subtopics List */}
                  {expandedChapters[chapter.id] && (
                    <div className="bg-slate-50 py-2">
                      {chapter.subtopics.map((subtopic) => {
                        const notesCount = getProgressCount(subtopic.id);
                        return (
                          <button
                            key={subtopic.id}
                            onClick={() => onSelectSubtopic(subtopic)}
                            className="w-full flex items-center justify-between py-2 px-4 pl-10 hover:bg-white hover:shadow-sm transition-all group"
                          >
                            <div className="flex items-center gap-3 text-left">
                                <div className="text-slate-300 group-hover:text-blue-500 transition-colors">
                                  {notesCount > 0 ? <CheckCircle2 size={14} className="text-green-500" /> : <Circle size={10} />}
                                </div>
                                <span className="text-sm text-slate-600 group-hover:text-slate-900">{subtopic.title}</span>
                            </div>
                            
                            {notesCount > 0 && (
                                <span className="text-[10px] font-bold bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                                    {notesCount} Notes
                                </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;