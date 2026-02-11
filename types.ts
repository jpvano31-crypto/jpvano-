
export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  password?: string;
  avatar: string;
  bio: string;
  country: string; // ISO 3166-1 alpha-2
  countryName: string;
  followersCount: number;
  followingCount: number;
  isVerified: boolean;
  isAdmin?: boolean;
  isProfessional?: boolean;
  isPrivate?: boolean;
  accountType: 'personal' | 'creator' | 'business';
}

export interface AdCampaign {
  id: string;
  userId: string;
  postId: string;
  totalBudget: number;
  costPerView: number;
  viewsPurchased: number;
  viewsDelivered: number;
  status: 'ACTIVE' | 'PAUSED' | 'FINISHED';
  startDate: string;
  endDate?: string;
  targetCountry?: string;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  country: string;
  mediaUrl: string | string[];
  mediaType: 'image' | 'video' | 'carousel';
  caption: string;
  category: string;
  keywords: string[];
  likesCount: number;
  hasLiked: boolean;
  comments: Comment[];
  timestamp: string;
  audioUrl?: string;
  audioName?: string;
  audioArtist?: string;
  isPromoted?: boolean;
  isVerifiedUser?: boolean;
  isPinned?: boolean;
  adId?: string; // Link com a campanha
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: string;
  likesCount: number;
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  country: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  timestamp: number;
}

export interface Highlight {
  id: string;
  title: string;
  cover: string;
  stories: Story[];
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  text: string;
  timestamp: string;
}

export interface AIMessage {
  role: 'user' | 'model';
  text: string;
}

export type AppTab = 'feed' | 'explore' | 'create' | 'ai_bot' | 'profile';
export type Screen = 'auth' | 'main' | 'postDetail' | 'admin_database' | 'settings' | 'ad_manager';
