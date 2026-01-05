import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2, BookOpen, Layers, FileText } from 'lucide-react';
import { SYLLABUS } from '../constants';
import { Subject, Chapter, SubTopic } from '../types';

const QuestionGenerator: React.FC = () => {
  // Selection State
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('');
  const [selectedSubtopic, setSelectedSubtopic] = useState<SubTopic | null>(null);

  // Config State
  const [qType, setQType] = useState('Statement Based');
  const [qCount, setQCount] = useState(5);
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Derived Data
  const currentSubject = SYLLABUS.find(s => s.id === selectedSubjectId);
  const currentChapter = currentSubject?.chapters.find(c => c.id === selectedChapterId);

  const generateQuestions = async () => {
    if (!selectedSubtopic) return;

    setIsLoading(true);
    setError(null);
    setQuestions([]); // Clear previous

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
        throw new Error('API_KEY not found in environment');
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Generate ${qCount} ${qType} questions for NEET UG aspirants on the topic "${selectedSubtopic.title}" from the chapter "${currentChapter?.title}" in ${currentSubject?.title}.
      
      Strictly follow this JSON structure for the output array:
      [
        {
          "question": "The question text here",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "answer": "Option A",
          "explanation": "Detailed explanation why Option A is correct."
        }
      ]
      
      IMPORTANT: Return ONLY the JSON array. Do not wrap in markdown code blocks.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-latest',
        contents: prompt,
      });

      const text = response.text || "[]";
      const jsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      
      try {
        const data = JSON.parse(jsonText);
        if (Array.isArray(data)) {
          setQuestions(data);
        } else {
            throw new Error("Response was not an array");
        }
      } catch (e) {
        console.error("Failed to parse JSON", e);
        setError("Failed to process AI response. Please try again.");
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error generating content");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto h-[calc(100vh-80px)] flex flex-col">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <Sparkles className="text-purple-600" /> Practice Generator
        </h1>
        <p className="text-slate-500 text-sm">Generate custom NEET-level questions using AI.</p>
      </div>

      {/* Configuration Panel */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6 space-y-4">
        
        {/* Topic Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Subject</label>
                <select 
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                    value={selectedSubjectId}
                    onChange={(e) => {
                        setSelectedSubjectId(e.target.value);
                        setSelectedChapterId('');
                        setSelectedSubtopic(null);
                    }}
                >
                    <option value="">Select Subject</option>
                    {SYLLABUS.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
            </div>
            
            <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Chapter</label>
                <select 
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-purple-500 outline-none text-sm disabled:opacity-50"
                    value={selectedChapterId}
                    onChange={(e) => {
                        setSelectedChapterId(e.target.value);
                        setSelectedSubtopic(null);
                    }}
                    disabled={!selectedSubjectId}
                >
                    <option value="">Select Chapter</option>
                    {currentSubject?.chapters.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                </select>
            </div>

            <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Subtopic</label>
                <select 
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-purple-500 outline-none text-sm disabled:opacity-50"
                    value={selectedSubtopic?.id || ''}
                    onChange={(e) => {
                        const sub = currentChapter?.subtopics.find(s => s.id === e.target.value);
                        setSelectedSubtopic(sub || null);
                    }}
                    disabled={!selectedChapterId}
                >
                    <option value="">Select Subtopic</option>
                    {currentChapter?.subtopics.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
            </div>
        </div>

        {/* Options */}
        <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-100">
             <div className="flex-1 min-w-[150px]">
                <label className="block text-xs font-semibold text-slate-500 mb-1">Question Type</label>
                <select 
                    value={qType} 
                    onChange={(e) => setQType(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                >
                    <option>Statement Based</option>
                    <option>Assertion & Reason</option>
                    <option>JEE Main Level</option>
                    <option>JEE Advanced Level</option>
                    <option>Match the Following</option>
                </select>
             </div>

             <div className="w-32">
                <label className="block text-xs font-semibold text-slate-500 mb-1">Count</label>
                <select 
                    value={qCount} 
                    onChange={(e) => setQCount(Number(e.target.value))}
                    className="w-full p-2 border rounded-lg bg-white focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                >
                    <option value={5}>5 Questions</option>
                    <option value={10}>10 Questions</option>
                    <option value={20}>20 Questions</option>
                    <option value={30}>30 Questions</option>
                    <option value={50}>50 Questions</option>
                </select>
             </div>

             <div className="flex items-end">
                <button 
                    onClick={generateQuestions}
                    disabled={!selectedSubtopic || isLoading}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all shadow-sm"
                >
                    {isLoading ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    Generate
                </button>
             </div>
        </div>
      </div>

      {/* Results Area */}
      <div className="flex-1 overflow-y-auto bg-slate-50 rounded-xl border border-slate-200 relative">
        {error && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 p-6">
                <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 text-center">
                    <p className="font-bold">Error</p>
                    <p className="text-sm">{error}</p>
                </div>
            </div>
        )}

        {questions.length === 0 && !isLoading && !error ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
                <BookOpen size={48} className="mb-4 opacity-50" />
                <h3 className="text-lg font-medium text-slate-600">Ready to Practice?</h3>
                <p className="max-w-xs mx-auto mt-2">Select a topic from the syllabus above, choose your difficulty, and start solving.</p>
            </div>
        ) : (
            <div className="p-4 space-y-6">
                {questions.map((q, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm animate-fade-in-up">
                        <div className="flex gap-3 mb-4">
                            <span className="bg-slate-100 text-slate-600 font-bold w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 border border-slate-200">
                                {idx + 1}
                            </span>
                            <div className="flex-1">
                                <p className="font-medium text-slate-800 text-lg leading-snug">{q.question}</p>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-2 mb-4 ml-11">
                            {q.options?.map((opt: string, i: number) => (
                            <div key={i} className="text-sm p-3 rounded-lg border border-slate-100 bg-slate-50 text-slate-700 hover:bg-slate-100 transition-colors">
                                <span className="font-bold mr-2 text-slate-400">{String.fromCharCode(65 + i)}.</span> {opt}
                            </div>
                            ))}
                        </div>

                        <details className="ml-11 group">
                            <summary className="cursor-pointer text-sm font-medium text-purple-600 hover:text-purple-700 flex items-center gap-2 w-fit select-none">
                                <span className="group-open:hidden">Show Answer</span>
                                <span className="hidden group-open:inline">Hide Answer</span>
                            </summary>
                            <div className="mt-3 bg-green-50 p-4 rounded-xl border border-green-100 text-sm animate-fade-in">
                                <p className="font-bold text-green-800 mb-2 flex items-center gap-2">
                                    <FileText size={16} /> Correct Answer: {q.answer}
                                </p>
                                <p className="text-green-800 leading-relaxed opacity-90">{q.explanation}</p>
                            </div>
                        </details>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default QuestionGenerator;