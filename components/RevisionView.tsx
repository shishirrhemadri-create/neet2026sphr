import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import { Note, FlagColor } from '../types';

interface RevisionViewProps {
  subtopicTitle: string;
  level: string;
  notes: Note[];
  onBack: () => void;
  onAddNote: (text: string, flag: FlagColor) => void;
  onEditNote: (noteId: string, text: string, flag: FlagColor) => void;
  onDeleteNote: (noteId: string) => void;
}

const RevisionView: React.FC<RevisionViewProps> = ({
  subtopicTitle,
  level,
  notes,
  onBack,
  onAddNote,
  onEditNote,
  onDeleteNote,
}) => {
  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteFlag, setNewNoteFlag] = useState<FlagColor>('green');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [editFlag, setEditFlag] = useState<FlagColor>('green');

  const handleAdd = () => {
    if (!newNoteText.trim()) return;
    onAddNote(newNoteText, newNoteFlag);
    setNewNoteText('');
    setNewNoteFlag('green');
  };

  const startEdit = (note: Note) => {
    setEditingId(note.id);
    setEditText(note.content);
    setEditFlag(note.flag);
  };

  const saveEdit = () => {
    if (editingId && editText.trim()) {
      onEditNote(editingId, editText, editFlag);
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const flagColors = {
    green: 'bg-green-100 text-green-800 border-green-200',
    yellow: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    red: 'bg-red-100 text-red-800 border-red-200',
  };

  const flagRingColors = {
    green: 'ring-green-500',
    yellow: 'ring-yellow-500',
    red: 'ring-red-500',
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-4 sticky top-0 z-10 flex items-center gap-3 shadow-sm">
        <button 
          onClick={onBack}
          className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="font-bold text-lg text-slate-800 leading-tight">{subtopicTitle}</h2>
          <span className="text-xs font-semibold px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded mt-1 inline-block">
            {level} - Notes & Issues
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 pb-24">
        
        {/* Note Input */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Add New Observation</label>
          <textarea
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            placeholder="Write down issues, key points, or doubts..."
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition-all text-sm mb-3"
            rows={3}
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg border border-slate-200">
              {(['green', 'yellow', 'red'] as FlagColor[]).map((color) => (
                <button
                  key={color}
                  onClick={() => setNewNoteFlag(color)}
                  className={`w-8 h-8 rounded-md flex items-center justify-center transition-all ${
                    newNoteFlag === color 
                      ? `${flagColors[color]} shadow-sm ring-2 ${flagRingColors[color]} ring-offset-1` 
                      : 'hover:bg-slate-200 opacity-60 hover:opacity-100'
                  }`}
                  title={`Flag as ${color}`}
                >
                  <div className={`w-3 h-3 rounded-full bg-${color}-500`}></div>
                </button>
              ))}
            </div>
            <button
              onClick={handleAdd}
              disabled={!newNoteText.trim()}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium shadow-sm shadow-blue-200"
            >
              <Plus size={16} /> Add Note
            </button>
          </div>
        </div>

        {/* Notes List */}
        <div className="space-y-4">
          {notes.length === 0 && (
            <div className="text-center py-10 opacity-50">
              <p className="text-slate-500">No notes yet for {level}</p>
            </div>
          )}
          
          {notes.map((note) => (
            <div 
              key={note.id} 
              className={`bg-white rounded-xl shadow-sm border p-4 transition-all ${
                editingId === note.id ? 'ring-2 ring-blue-500 border-transparent' : 'border-slate-200 hover:shadow-md'
              }`}
            >
              {editingId === note.id ? (
                // Edit Mode
                <div className="space-y-3">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-md focus:outline-none text-sm"
                    rows={3}
                  />
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                       {(['green', 'yellow', 'red'] as FlagColor[]).map((color) => (
                        <button
                          key={color}
                          onClick={() => setEditFlag(color)}
                          className={`w-6 h-6 rounded flex items-center justify-center transition-all ${
                            editFlag === color 
                              ? `${flagColors[color]} ring-1 ring-offset-1 ${flagRingColors[color]}` 
                              : 'opacity-40'
                          }`}
                        >
                          <div className={`w-2 h-2 rounded-full bg-${color}-500`}></div>
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <button onClick={cancelEdit} className="p-2 text-slate-500 hover:bg-slate-100 rounded-full">
                        <X size={16} />
                      </button>
                      <button onClick={saveEdit} className="p-2 text-green-600 hover:bg-green-50 rounded-full">
                        <Check size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                // View Mode
                <div className="flex gap-3">
                  <div className={`flex-shrink-0 w-1.5 self-stretch rounded-full ${
                    note.flag === 'red' ? 'bg-red-500' : 
                    note.flag === 'yellow' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}></div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                         note.flag === 'red' ? 'bg-red-100 text-red-700' : 
                         note.flag === 'yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {note.flag} Flag
                      </span>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                          onClick={() => startEdit(note)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          onClick={() => onDeleteNote(note.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="text-slate-800 text-sm whitespace-pre-wrap leading-relaxed">{note.content}</p>
                    <p className="text-[10px] text-slate-400 mt-2 text-right">
                      {new Date(note.timestamp).toLocaleDateString()} • {new Date(note.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RevisionView;