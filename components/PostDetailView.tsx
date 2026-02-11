
import React, { useState } from 'react';
import { ArrowLeft, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, CheckCircle2, Music } from 'lucide-react';
import { Post, User } from '../types';

interface PostDetailViewProps {
  post: Post;
  currentUser: User | null;
  onBack: () => void;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  onToggleSave: (postId: string) => void;
  isSaved: boolean;
}

const PostDetailView: React.FC<PostDetailViewProps> = ({ 
  post, currentUser, onBack, onLike, onComment, onToggleSave, isSaved 
}) => {
  const [commentText, setCommentText] = useState('');

  const handleSendComment = () => {
    if (commentText.trim()) {
      onComment(post.id, commentText);
      setCommentText('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="flex items-center px-6 py-6 border-b-[4px] border-black bg-white sticky top-0 z-50">
        <button onClick={onBack} className="p-2 border-[3px] border-black active:bg-gray-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <ArrowLeft className="w-6 h-6" strokeWidth={3} />
        </button>
        <h2 className="flex-1 text-center text-xs font-black uppercase tracking-[0.3em]">Publicação</h2>
        <div className="w-10"></div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <div className="flex items-center space-x-4 px-6 py-5">
          <img src={post.userAvatar} className="w-10 h-10 rounded-full border-[3px] border-black" />
          <div className="flex flex-col">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black uppercase tracking-widest">{post.username}</span>
              {post.isVerifiedUser && <CheckCircle2 className="w-4 h-4 text-black fill-black" />}
            </div>
            {post.audioName && (
              <div className="flex items-center space-x-2 text-blue-600">
                <Music className="w-3 h-3" />
                <span className="text-[9px] font-black uppercase tracking-widest">{post.audioName}</span>
              </div>
            )}
          </div>
        </div>

        <div className="aspect-square bg-gray-50 border-y-[4px] border-black relative">
          {post.mediaType === 'video' ? (
            <video src={post.mediaUrl as string} className="w-full h-full object-cover" controls autoPlay loop />
          ) : Array.isArray(post.mediaUrl) ? (
            <img src={post.mediaUrl[0]} className="w-full h-full object-cover" />
          ) : (
            <img src={post.mediaUrl as string} className="w-full h-full object-cover" />
          )}
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-8">
              <button onClick={() => onLike(post.id)}><Heart className={`w-8 h-8 ${post.hasLiked ? 'fill-black text-black' : ''}`} strokeWidth={2.5} /></button>
              <button><MessageCircle className="w-8 h-8" strokeWidth={2.5} /></button>
              <button><Send className="w-8 h-8 -rotate-12" strokeWidth={2.5} /></button>
            </div>
            <button onClick={() => onToggleSave(post.id)}><Bookmark className={`w-8 h-8 ${isSaved ? 'fill-black text-black' : ''}`} strokeWidth={2.5} /></button>
          </div>

          <p className="text-[11px] font-black uppercase tracking-widest">{post.likesCount.toLocaleString()} curtidas</p>
          <div className="mt-4">
            <span className="font-black mr-2 uppercase text-xs">@{post.username}</span>
            <span className="text-[11px] font-bold uppercase tracking-wide text-gray-800 leading-relaxed">{post.caption}</span>
          </div>
          
          <div className="mt-8 space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Comentários ({post.comments.length})</h3>
            {post.comments.map(c => (
              <div key={c.id} className="flex space-x-4">
                <div className="w-8 h-8 rounded-full border-[2px] border-black flex-shrink-0 bg-gray-100"></div>
                <div>
                   <p className="text-[11px]">
                     <span className="font-black uppercase mr-2">@{c.username}</span>
                     <span className="text-gray-600 font-bold uppercase">{c.text}</span>
                   </p>
                   <p className="text-[8px] font-black uppercase text-gray-300 mt-1">{c.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-6 border-t-[4px] border-black bg-white sticky bottom-0">
        <div className="flex items-center border-[3px] border-black p-1 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
           <input 
             type="text" 
             placeholder="COMENTAR..." 
             className="flex-1 px-4 py-3 text-[10px] font-black uppercase outline-none"
             value={commentText}
             onChange={(e) => setCommentText(e.target.value)}
             onKeyPress={(e) => e.key === 'Enter' && handleSendComment()}
           />
           <button 
             onClick={handleSendComment}
             className="bg-black text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest"
           >
             Enviar
           </button>
        </div>
      </div>
    </div>
  );
};

export default PostDetailView;
