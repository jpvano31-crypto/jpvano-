
import React, { useState } from 'react';
import { Search, Play, User as UserIcon, CheckCircle2 } from 'lucide-react';
import { User } from '../types';

interface ExploreViewProps {
  users?: User[];
  onProfileClick?: (userId: string) => void;
}

const ExploreView: React.FC<ExploreViewProps> = ({ users = [], onProfileClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const gridItems = Array.from({ length: 24 }).map((_, i) => ({
    id: i,
    type: i % 7 === 0 ? 'video' : 'image',
    size: i % 11 === 0 ? 'large' : 'small',
    url: `https://picsum.photos/seed/explore-${i}/500`
  }));

  const filteredUsers = searchTerm.trim() 
    ? users.filter(u => 
        u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
        u.displayName.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 10)
    : [];

  return (
    <div className="flex flex-col bg-white min-h-full">
      <div className="sticky top-0 z-10 px-4 py-4 bg-white/95 backdrop-blur-md border-b-[3px] border-black">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
          <input 
            type="text" 
            placeholder="PESQUISAR NO JPVANO..." 
            className="w-full bg-white border-[3px] border-black rounded-none py-3 pl-12 pr-4 text-[10px] font-black uppercase tracking-widest focus:ring-0 outline-none placeholder:text-gray-300 transition-all focus:bg-gray-50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {searchTerm.trim() !== '' ? (
        <div className="flex-1 bg-white p-4 space-y-4 animate-in fade-in duration-300">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Resultados da Pesquisa</h3>
          {filteredUsers.map(u => (
            <div 
              key={u.id} 
              onClick={() => onProfileClick && onProfileClick(u.id)}
              className="flex items-center justify-between p-4 border-[2px] border-black active:bg-gray-100 transition-all cursor-pointer"
            >
              <div className="flex items-center space-x-4">
                <img src={u.avatar} className="w-12 h-12 rounded-full border-2 border-black object-cover" />
                <div>
                  <div className="flex items-center space-x-1">
                    <p className="text-[11px] font-black uppercase tracking-widest">{u.displayName}</p>
                    {u.isVerified && <CheckCircle2 className="w-3 h-3 text-black fill-black" />}
                  </div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">@{u.username}</p>
                </div>
              </div>
              <button className="bg-black text-white px-4 py-2 text-[9px] font-black uppercase tracking-widest">Ver Perfil</button>
            </div>
          ))}
          {filteredUsers.length === 0 && (
            <div className="py-20 text-center opacity-30">
               <UserIcon className="w-12 h-12 mx-auto mb-3" />
               <p className="text-[10px] font-black uppercase tracking-[0.2em]">Nenhum usuário encontrado</p>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-[1px] bg-gray-100">
          {gridItems.map((item) => (
            <div 
              key={item.id} 
              className={`relative bg-white aspect-square overflow-hidden cursor-pointer active:opacity-70 transition-all ${item.size === 'large' ? 'row-span-2 col-span-2' : ''}`}
            >
              <img 
                src={item.url} 
                alt="Explore content" 
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {item.type === 'video' && (
                <Play className="absolute top-3 right-3 w-5 h-5 text-white drop-shadow-xl" fill="currentColor" />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExploreView;
