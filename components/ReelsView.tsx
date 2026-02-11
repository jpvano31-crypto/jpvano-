
import React, { useState } from 'react';
// Added missing 'Tv' import
import { Camera, Music, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Tv } from 'lucide-react';
import { Post } from '../types';

interface ReelsViewProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
}

const ReelsView: React.FC<ReelsViewProps> = ({ posts, onLike, onComment }) => {
  const [activeReelIndex, setActiveReelIndex] = useState(0);

  if (posts.length === 0) {
    return (
      <div className="h-full bg-black flex flex-col items-center justify-center text-white p-10 text-center">
        {/* Fixed: Tv is now imported */}
        <Tv className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-xs font-black uppercase tracking-widest opacity-40">Nenhum Reel disponível no momento.</p>
      </div>
    );
  }

  return (
    <div className="h-full bg-black relative snap-y snap-mandatory overflow-y-auto no-scrollbar">
      {posts.map((reel, i) => (
        <div key={reel.id} className="h-full w-full snap-start relative flex flex-col justify-end bg-black">
          <video 
            src={reel.mediaUrl as string} 
            className="absolute inset-0 w-full h-full object-cover" 
            autoPlay={i === activeReelIndex} 
            muted 
            loop 
          />
          
          <div className="absolute inset-0 reels-overlay pointer-events-none"></div>

          <header className="absolute top-0 inset-x-0 p-6 flex items-center justify-between text-white z-20">
            <h2 className="text-xl font-black uppercase italic">Reels</h2>
            <Camera className="w-7 h-7" />
          </header>

          <div className="relative z-10 p-6 flex items-end justify-between">
            <div className="flex-1 space-y-4 pr-12">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                   <img src={reel.userAvatar} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-black uppercase text-white">@{reel.username}</span>
                <button className="border border-white px-3 py-1 text-[8px] font-black uppercase text-white rounded-none">Seguir</button>
              </div>
              <p className="text-[10px] font-bold text-white uppercase leading-relaxed line-clamp-2">{reel.caption}</p>
              <div className="flex items-center space-x-2 text-white">
                <Music className="w-3 h-3" />
                <span className="text-[9px] font-black uppercase tracking-widest">Original Audio</span>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-6 text-white pb-4">
              <div className="flex flex-col items-center cursor-pointer" onClick={() => onLike(reel.id)}>
                <Heart className={`w-8 h-8 mb-1 ${reel.hasLiked ? 'fill-white' : ''}`} strokeWidth={2.5} />
                <span className="text-[9px] font-black uppercase">{reel.likesCount}</span>
              </div>
              <div className="flex flex-col items-center cursor-pointer">
                <MessageCircle className="w-8 h-8 mb-1" strokeWidth={2.5} />
                <span className="text-[9px] font-black uppercase">{reel.comments.length}</span>
              </div>
              <Send className="w-8 h-8 cursor-pointer" strokeWidth={2.5} />
              <Bookmark className="w-8 h-8 cursor-pointer" strokeWidth={2.5} />
              <MoreHorizontal className="w-8 h-8 cursor-pointer" strokeWidth={2.5} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReelsView;
