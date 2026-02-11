
import React, { useState, useRef } from 'react';
import { X, Image, Video, Film, Loader2, Music, Hash, Tag, Globe } from 'lucide-react';
import { Post, User } from '../types';
import { CATEGORIES } from '../services/database';

interface CreatePostViewProps {
  onCreated: (content: Post) => void;
  currentUser: User;
}

const CreatePostView: React.FC<CreatePostViewProps> = ({ onCreated, currentUser }) => {
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [keywords, setKeywords] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setSelectedMedia(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = () => {
    if (!selectedMedia) return;
    setIsUploading(true);
    setTimeout(() => {
      const newPost: Post = {
        id: `px-${Date.now()}`,
        userId: currentUser.id,
        username: currentUser.username,
        userAvatar: currentUser.avatar,
        country: currentUser.country,
        mediaUrl: selectedMedia,
        mediaType: 'image',
        caption: caption,
        category: category,
        keywords: keywords.split(',').map(k => k.trim().toUpperCase()).filter(k => k !== ''),
        likesCount: 0,
        hasLiked: false,
        comments: [],
        timestamp: 'AGORA'
      };
      onCreated(newPost);
      setIsUploading(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="px-6 py-6 border-b-4 border-black flex items-center justify-between sticky top-0 bg-white z-40">
        <h2 className="text-xs font-black uppercase tracking-[0.3em]">Nova Publicação X</h2>
        <button 
          onClick={handleCreate}
          disabled={!selectedMedia || isUploading}
          className="bg-black text-white px-6 py-3 text-[10px] font-black uppercase border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] active:shadow-none disabled:opacity-30"
        >
          {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirmar'}
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div 
          className="aspect-square bg-gray-50 border-b-4 border-black flex items-center justify-center cursor-pointer relative"
          onClick={() => fileInputRef.current?.click()}
        >
          {selectedMedia ? (
            <img src={selectedMedia} className="w-full h-full object-cover" />
          ) : (
            <div className="text-center opacity-20">
              <Image className="w-20 h-20 mx-auto mb-4" strokeWidth={3} />
              <p className="text-[10px] font-black uppercase tracking-[0.4em]">Selecione Mídia</p>
            </div>
          )}
          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-[8px] font-black flex items-center space-x-2">
            <Globe className="w-3 h-3" />
            <span>ORIGEM: {currentUser.countryName}</span>
          </div>
        </div>

        <div className="p-8 space-y-10">
          <div className="space-y-4">
             <label className="text-[10px] font-black uppercase tracking-widest text-blue-600">Legenda do Post</label>
             <textarea 
               className="w-full h-32 border-4 border-black p-4 text-xs font-black uppercase outline-none focus:bg-gray-50"
               placeholder="DESCREVA SUA IDEIA..."
               value={caption}
               onChange={(e) => setCaption(e.target.value)}
             />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-600">Categoria</label>
              <select 
                className="w-full border-4 border-black p-4 text-[10px] font-black uppercase bg-white outline-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-600">Keywords (Vírula)</label>
              <input 
                type="text"
                className="w-full border-4 border-black p-4 text-[10px] font-black uppercase outline-none"
                placeholder="TAG1, TAG2..."
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
      <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileChange} />
    </div>
  );
};

export default CreatePostView;
