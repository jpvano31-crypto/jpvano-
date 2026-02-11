
import React, { useEffect, useState } from 'react';
import { X, MoreHorizontal, Send, Heart } from 'lucide-react';
import { Story } from '../types';

interface StoryModalProps {
  storyId: string; // This is the user ID in this context
  stories: Story[];
  onClose: () => void;
}

const StoryModal: React.FC<StoryModalProps> = ({ storyId, stories, onClose }) => {
  const userStories = stories.filter(s => s.userId === storyId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const activeStory = userStories[currentIndex];

  useEffect(() => {
    if (!activeStory) return;
    
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          if (currentIndex < userStories.length - 1) {
            setCurrentIndex(currentIndex + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 1;
      });
    }, 50); // ~5 seconds per story

    return () => clearInterval(interval);
  }, [currentIndex, userStories.length, activeStory, onClose]);

  if (!activeStory) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      {/* Progress Bars */}
      <div className="absolute top-4 inset-x-4 flex space-x-1 z-10">
        {userStories.map((_, i) => (
          <div key={i} className="h-0.5 flex-1 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-75" 
              style={{ width: i < currentIndex ? '100%' : i === currentIndex ? `${progress}%` : '0%' }}
            ></div>
          </div>
        ))}
      </div>

      <header className="absolute top-10 inset-x-4 flex items-center justify-between z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full border border-white overflow-hidden p-[1px]">
             <img src={activeStory.userAvatar} className="w-full h-full rounded-full object-cover" />
          </div>
          <div>
            <p className="text-white text-xs font-black uppercase tracking-widest">{activeStory.username}</p>
            <p className="text-white/40 text-[9px] font-bold uppercase tracking-widest mt-0.5">Agora</p>
          </div>
        </div>
        <div className="flex items-center space-x-5">
           <MoreHorizontal className="text-white w-6 h-6" />
           <button onClick={onClose}><X className="text-white w-8 h-8" /></button>
        </div>
      </header>

      {/* Navigation Areas */}
      <div className="absolute inset-0 flex">
        <div 
          className="flex-1 h-full cursor-pointer" 
          onClick={() => currentIndex > 0 ? setCurrentIndex(currentIndex - 1) : onClose()}
        ></div>
        <div 
          className="flex-1 h-full cursor-pointer" 
          onClick={() => currentIndex < userStories.length - 1 ? setCurrentIndex(currentIndex + 1) : onClose()}
        ></div>
      </div>

      <div className="flex-1 relative bg-black flex items-center justify-center">
        {activeStory.mediaType === 'video' ? (
          <video src={activeStory.mediaUrl} className="max-w-full max-h-full object-contain" autoPlay muted playsInline />
        ) : (
          <img src={activeStory.mediaUrl} className="max-w-full max-h-full object-contain" />
        )}
      </div>

      <footer className="p-8 flex items-center space-x-6 bg-gradient-to-t from-black to-transparent z-10">
        <div className="flex-1">
          <input 
            type="text" 
            placeholder="ENVIAR RESPOSTA..." 
            className="w-full bg-black/40 border border-white/20 rounded-none px-6 py-4 text-white text-[10px] font-black uppercase tracking-widest outline-none focus:border-white transition-all"
          />
        </div>
        <Heart className="text-white w-7 h-7" />
        <Send className="text-white w-7 h-7 -rotate-12" />
      </footer>
    </div>
  );
};

export default StoryModal;
