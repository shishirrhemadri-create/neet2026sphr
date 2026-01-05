import { UserProgress, StudySession, StudyGroup, GroupMember } from '../types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'neet_2026_user_progress';
const SESSION_KEY = 'neet_2026_study_sessions';
const GROUPS_KEY = 'neet_2026_groups';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const CloudService = {
  async saveProgress(progress: UserProgress): Promise<void> {
    await delay(300); 
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  },

  async loadProgress(): Promise<UserProgress> {
    await delay(300);
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  },

  async saveSession(session: StudySession): Promise<void> {
    await delay(300);
    const sessions = await CloudService.loadSessions();
    sessions.push(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessions));
  },

  async loadSessions(): Promise<StudySession[]> {
    const stored = localStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  // --- Group Methods ---

  async createGroup(groupName: string, creatorEmail: string, creatorName: string): Promise<StudyGroup> {
    await delay(300);
    const groups = await CloudService.getAllGroups();
    
    const newGroup: StudyGroup = {
      id: uuidv4(),
      name: groupName,
      createdBy: creatorEmail,
      members: [{
        email: creatorEmail,
        nickname: creatorName, // Default to name
        isStudying: false,
        lastSeen: Date.now()
      }]
    };

    groups.push(newGroup);
    localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
    return newGroup;
  },

  async getAllGroups(): Promise<StudyGroup[]> {
    // Simulating fetching all groups from DB
    const stored = localStorage.getItem(GROUPS_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  async getUserGroups(userEmail: string): Promise<StudyGroup[]> {
    await delay(200);
    const allGroups = await CloudService.getAllGroups();
    return allGroups.filter(g => g.members.some(m => m.email === userEmail));
  },

  async addMemberToGroup(groupId: string, newMemberEmail: string): Promise<void> {
    await delay(300);
    const allGroups = await CloudService.getAllGroups();
    const groupIndex = allGroups.findIndex(g => g.id === groupId);
    
    if (groupIndex > -1) {
      const group = allGroups[groupIndex];
      // Check if already exists
      if (!group.members.some(m => m.email === newMemberEmail)) {
        group.members.push({
          email: newMemberEmail,
          nickname: newMemberEmail.split('@')[0], // Default nickname
          isStudying: false,
          lastSeen: Date.now()
        });
        localStorage.setItem(GROUPS_KEY, JSON.stringify(allGroups));
      }
    }
  },

  async updateNickname(groupId: string, email: string, newNickname: string): Promise<void> {
    const allGroups = await CloudService.getAllGroups();
    const groupIndex = allGroups.findIndex(g => g.id === groupId);
    if (groupIndex > -1) {
      const member = allGroups[groupIndex].members.find(m => m.email === email);
      if (member) {
        member.nickname = newNickname;
        localStorage.setItem(GROUPS_KEY, JSON.stringify(allGroups));
      }
    }
  },

  async updateStudyStatus(email: string, isStudying: boolean, startTime?: number): Promise<void> {
    // Updates the user's status across ALL groups they are part of
    const allGroups = await CloudService.getAllGroups();
    let changed = false;

    allGroups.forEach(group => {
      const member = group.members.find(m => m.email === email);
      if (member) {
        member.isStudying = isStudying;
        member.lastSeen = Date.now();
        if (isStudying && startTime) {
          member.studyStartTime = startTime;
        } else if (!isStudying) {
          member.studyStartTime = undefined;
        }
        changed = true;
      }
    });

    if (changed) {
      localStorage.setItem(GROUPS_KEY, JSON.stringify(allGroups));
    }
  },

  async clearData(): Promise<void> {
    await delay(300);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(GROUPS_KEY);
  }
};