
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Capsule {
  id: string;
  uuid: string;
  accessCode: string;
  title: string;
  description?: string;
  theme: CapsuleTheme;
  unlockDate: Date;
  isPublic: boolean;
  isUnlocked: boolean;
  createdAt: Date;
  updatedAt: Date;
  creatorId: string;
  creator?: User;
  media?: Media[];
  collaborations?: Collaboration[];
  reactions?: Reaction[];
  comments?: Comment[];
}

export interface Media {
  id: string;
  capsuleId: string;
  type: MediaType;
  url: string;
  blurUrl?: string;
  title?: string;
  description?: string;
  order: number;
  createdAt: Date;
}

export interface Collaboration {
  id: string;
  capsuleId: string;
  userId: string;
  role: CollaborationRole;
  invitedAt: Date;
  joinedAt?: Date;
  user?: User;
}

export interface Reaction {
  id: string;
  capsuleId: string;
  userId: string;
  type: ReactionType;
  createdAt: Date;
  user?: User;
}

export interface Comment {
  id: string;
  capsuleId: string;
  userId: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  user?: User;
}

export enum CapsuleTheme {
  BIRTHDAY = 'BIRTHDAY',
  ANNIVERSARY = 'ANNIVERSARY',
  LOVE = 'LOVE',
  FRIENDSHIP = 'FRIENDSHIP',
  PERSONAL_GROWTH = 'PERSONAL_GROWTH',
  CELEBRATION = 'CELEBRATION',
  MEMORIES = 'MEMORIES',
  ACHIEVEMENT = 'ACHIEVEMENT'
}

export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  TEXT = 'TEXT',
  DOCUMENT = 'DOCUMENT'
}

export enum CollaborationRole {
  OWNER = 'OWNER',
  CONTRIBUTOR = 'CONTRIBUTOR',
  VIEWER = 'VIEWER'
}

export enum ReactionType {
  HEART = 'HEART',
  LAUGH = 'LAUGH',
  CRY = 'CRY',
  SURPRISED = 'SURPRISED',
  THUMBS_UP = 'THUMBS_UP',
  FIRE = 'FIRE'
}

export interface ThemeConfig {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  icon: string;
  description: string;
}

export interface CapsuleFormData {
  title: string;
  description: string;
  theme: CapsuleTheme;
  unlockDate: Date;
  isPublic: boolean;
  files: File[];
  textNotes: string[];
}
