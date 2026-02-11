
import { Post, User } from './types';

export const ADMIN_CREDENTIALS = {
  email: 'jcodogn@gmail.com',
  password: 'Pedro12@'
};

// URLs de áudio reais (samples públicos para demonstração funcional)
export const TRACKS_LIBRARY = [
  { id: 't1', name: 'Baila Mais', artist: 'MC Kevin o Chris', genre: 'Funk', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 't2', name: 'Bolado pra Crise', artist: 'MC Poze do Rodo', genre: 'Funk', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 't3', name: 'Tudo OK', artist: 'Thiaguinho MT', genre: 'Funk', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 't4', name: 'Vampiro', artist: 'Matuê', genre: 'Trap', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 't5', name: 'Nois é Nois', artist: 'L7NNON', genre: 'Trap', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 't6', name: 'Flowers', artist: 'Miley Cyrus', genre: 'Pop', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 't7', name: 'Cruel Summer', artist: 'Taylor Swift', genre: 'Pop', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
];

export const MOCK_USERS: User[] = [
  {
    id: 'admin',
    username: 'jp_admin',
    displayName: 'João Paulo (Admin)',
    email: 'jcodogn@gmail.com',
    password: 'Pedro12@',
    avatar: 'https://picsum.photos/seed/admin/200',
    bio: 'Administrador Geral da JPVano Labs ⚡',
    followersCount: 15000,
    followingCount: 10,
    isVerified: true,
    isAdmin: true,
    accountType: 'business',
    // Added missing properties
    country: 'BR',
    countryName: 'Brasil'
  },
  {
    id: 'u2',
    username: 'ana_dev',
    displayName: 'Ana Paula',
    email: 'ana@example.com',
    password: '123',
    avatar: 'https://picsum.photos/seed/ana/200',
    bio: 'UI/UX Designer & Coffee Lover ☕',
    followersCount: 1240,
    followingCount: 450,
    isVerified: true,
    accountType: 'creator',
    // Added missing properties
    country: 'BR',
    countryName: 'Brasil'
  },
  {
    id: 'u3',
    username: 'marcos_tech',
    displayName: 'Marcos Silva',
    email: 'marcos@example.com',
    password: '123',
    avatar: 'https://picsum.photos/seed/marcos/200',
    bio: 'Fullstack Developer | React Native expert',
    followersCount: 890,
    followingCount: 1100,
    isVerified: false,
    accountType: 'personal',
    // Added missing properties
    country: 'BR',
    countryName: 'Brasil'
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u2',
    username: 'ana_dev',
    userAvatar: 'https://picsum.photos/seed/ana/200',
    country: 'BR', // Added missing required property
    mediaUrl: 'https://picsum.photos/seed/design/800',
    mediaType: 'image',
    caption: 'Explorando novas interfaces para o JPVano! #design #social',
    category: 'TECNOLOGIA', // Category is a required field
    keywords: ['DESIGN', 'SOCIAL'],
    likesCount: 342,
    hasLiked: false,
    audioName: 'Vampiro',
    audioArtist: 'Matuê',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    comments: [
      { id: 'c1', userId: 'admin', username: 'jp_admin', text: 'Excelente trabalho!', timestamp: '2h', likesCount: 0 }
    ],
    timestamp: '2h'
  },
  {
    id: 'p2',
    userId: 'u3',
    username: 'marcos_tech',
    userAvatar: 'https://picsum.photos/seed/marcos/200',
    country: 'BR', // Added missing required property
    mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    mediaType: 'video',
    caption: 'Testando o player de vídeo nativo. Performance nota 10! 🚀',
    category: 'TECNOLOGIA',
    keywords: ['VIDEO', 'TECH'],
    likesCount: 120,
    hasLiked: true,
    audioName: 'Baila Mais',
    audioArtist: 'MC Kevin o Chris',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    comments: [],
    timestamp: '5h'
  }
];
