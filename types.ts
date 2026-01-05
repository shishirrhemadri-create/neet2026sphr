export type FlagColor = 'green' | 'yellow' | 'red';

export interface Note {
  id: string;
  content: string;
  flag: FlagColor;
  timestamp: number;
}

export interface SubtopicProgress {
  [revisionLevel: string]: Note[]; // "R1" | "R2" | "R3" | "R4" | "R5"
}

export interface UserProgress {
  [subtopicId: string]: SubtopicProgress;
}

export interface SubTopic {
  id: string;
  title: string;
}

export interface Chapter {
  id: string;
  title: string;
  weightage?: number; // Percentage or avg marks
  subtopics: SubTopic[];
}

export interface Subject {
  id: string;
  title: string;
  chapters: Chapter[];
}

export interface RedFlagItem {
  note: Note;
  subtopicId: string;
  subtopicName: string;
  chapterName: string;
  revisionLevel: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  photoUrl?: string;
}

export interface StudySession {
  id: string;
  date: string; // ISO date string YYYY-MM-DD
  durationSeconds: number;
  timestamp: number;
}

export interface GroupMember {
  email: string;
  nickname: string;
  isStudying: boolean;
  studyStartTime?: number; // Timestamp when they started
  lastSeen: number;
}

export interface StudyGroup {
  id: string;
  name: string;
  members: GroupMember[];
  createdBy: string; // email
}