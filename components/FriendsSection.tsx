import React, { useState, useEffect } from 'react';
import { Users, Plus, UserPlus, Edit2, Check, Clock, Loader2, ArrowLeft } from 'lucide-react';
import { StudyGroup, GroupMember, User } from '../types';
import { CloudService } from '../services/cloudService';

const FriendsSection: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  
  // Forms
  const [newGroupName, setNewGroupName] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  
  // Edit Nickname
  const [editingNickname, setEditingNickname] = useState<string | null>(null); // email of user being edited
  const [tempNickname, setTempNickname] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('neet_tracker_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Poll for group updates to get "Live" status
  useEffect(() => {
    if (!user) return;

    const fetchGroups = async () => {
      const data = await CloudService.getUserGroups(user.email);
      setGroups(data);
      setIsLoading(false);
    };

    fetchGroups();
    const interval = setInterval(fetchGroups, 5000); // Poll every 5 seconds
    return () => clearInterval(interval);
  }, [user]);

  const handleCreateGroup = async () => {
    if (!user || !newGroupName.trim()) return;
    setIsCreating(true);
    await CloudService.createGroup(newGroupName, user.email, user.name);
    setNewGroupName('');
    const updated = await CloudService.getUserGroups(user.email);
    setGroups(updated);
    setIsCreating(false);
  };

  const handleAddMember = async () => {
    if (!activeGroupId || !newMemberEmail.trim()) return;
    await CloudService.addMemberToGroup(activeGroupId, newMemberEmail);
    setNewMemberEmail('');
    // Optimistic update or wait for poll
    const updated = await CloudService.getUserGroups(user!.email);
    setGroups(updated);
  };

  const handleUpdateNickname = async (email: string) => {
    if (!activeGroupId) return;
    await CloudService.updateNickname(activeGroupId, email, tempNickname);
    setEditingNickname(null);
    const updated = await CloudService.getUserGroups(user!.email);
    setGroups(updated);
  };

  const activeGroup = groups.find(g => g.id === activeGroupId);

  const getTimerString = (startTime?: number) => {
    if (!startTime) return '00:00';
    const seconds = Math.floor((Date.now() - startTime) / 1000);
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  if (!user) return null;

  return (
    <div className="p-4 max-w-3xl mx-auto h-full flex flex-col">
      <h1 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <Users className="text-blue-600" /> Study Groups
      </h1>

      {activeGroupId && activeGroup ? (
        // --- Single Group View ---
        <div className="flex-1 flex flex-col animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
             <button onClick={() => setActiveGroupId(null)} className="p-2 hover:bg-slate-100 rounded-full">
               <ArrowLeft size={20} className="text-slate-600" />
             </button>
             <div>
                <h2 className="text-xl font-bold text-slate-800">{activeGroup.name}</h2>
                <p className="text-xs text-slate-500">{activeGroup.members.length} members</p>
             </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-4">
             <h3 className="text-sm font-semibold text-slate-600 mb-3 uppercase tracking-wider">Add Friends</h3>
             <div className="flex gap-2">
               <input 
                 type="email" 
                 placeholder="Friend's Google Email" 
                 className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                 value={newMemberEmail}
                 onChange={(e) => setNewMemberEmail(e.target.value)}
               />
               <button 
                 onClick={handleAddMember}
                 className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm font-medium"
               >
                 <UserPlus size={16} /> Add
               </button>
             </div>
          </div>

          <div className="space-y-3">
            {activeGroup.members.map(member => (
              <div key={member.email} className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between shadow-sm">
                 <div className="flex items-center gap-3">
                   <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold border border-indigo-200">
                        {member.nickname ? member.nickname[0].toUpperCase() : '?'}
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${member.isStudying ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></div>
                   </div>
                   
                   <div>
                     <div className="flex items-center gap-2">
                       {editingNickname === member.email ? (
                         <div className="flex items-center gap-2">
                           <input 
                             className="border-b border-blue-500 focus:outline-none text-sm w-24"
                             value={tempNickname}
                             onChange={e => setTempNickname(e.target.value)}
                             autoFocus
                           />
                           <button onClick={() => handleUpdateNickname(member.email)} className="text-green-600"><Check size={14}/></button>
                         </div>
                       ) : (
                         <>
                            <p className="font-semibold text-slate-800">{member.nickname}</p>
                            <button 
                              onClick={() => {
                                setEditingNickname(member.email);
                                setTempNickname(member.nickname);
                              }}
                              className="text-slate-300 hover:text-slate-500"
                            >
                              <Edit2 size={12} />
                            </button>
                         </>
                       )}
                     </div>
                     <p className="text-[10px] text-slate-400">{member.email}</p>
                   </div>
                 </div>

                 <div className="text-right">
                    {member.isStudying ? (
                      <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        <Clock size={12} />
                        <span className="text-xs font-bold tabular-nums">
                          {getTimerString(member.studyStartTime)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400">Idle</span>
                    )}
                 </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // --- Group List View ---
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center p-10"><Loader2 className="animate-spin text-blue-500" /></div>
          ) : (
            <div className="space-y-4">
              {/* Create Group Card */}
              <div className="bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl p-4">
                <p className="text-sm font-semibold text-slate-600 mb-2">Create New Group</p>
                <div className="flex gap-2">
                   <input 
                     type="text" 
                     placeholder="Group Name (e.g. Bio Squad)" 
                     className="flex-1 p-2 bg-white rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                     value={newGroupName}
                     onChange={(e) => setNewGroupName(e.target.value)}
                   />
                   <button 
                     onClick={handleCreateGroup}
                     disabled={isCreating}
                     className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900 disabled:opacity-70 flex items-center gap-2 text-sm font-medium"
                   >
                     <Plus size={16} /> Create
                   </button>
                </div>
              </div>

              {groups.length === 0 && (
                 <div className="text-center py-10 text-slate-400">
                    <Users size={48} className="mx-auto mb-2 opacity-50" />
                    <p>No groups yet. Create one to study with friends!</p>
                 </div>
              )}

              {/* Existing Groups */}
              {groups.map(group => {
                const studyingCount = group.members.filter(m => m.isStudying).length;
                return (
                  <button 
                    key={group.id}
                    onClick={() => setActiveGroupId(group.id)}
                    className="w-full bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all text-left group"
                  >
                     <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{group.name}</h3>
                        {studyingCount > 0 && (
                          <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                             <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                             {studyingCount} Studying
                          </span>
                        )}
                     </div>
                     <p className="text-sm text-slate-500">{group.members.length} Members</p>
                     
                     <div className="flex -space-x-2 mt-3">
                        {group.members.slice(0, 4).map((m, i) => (
                           <div key={i} className="w-6 h-6 rounded-full bg-slate-200 border border-white text-[10px] flex items-center justify-center font-bold text-slate-600">
                              {m.nickname ? m.nickname[0].toUpperCase() : '?'}
                           </div>
                        ))}
                        {group.members.length > 4 && (
                           <div className="w-6 h-6 rounded-full bg-slate-100 border border-white text-[8px] flex items-center justify-center font-bold text-slate-500">
                             +{group.members.length - 4}
                           </div>
                        )}
                     </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FriendsSection;