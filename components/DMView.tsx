
import React, { useState } from 'react';
import { ArrowLeft, Search, Camera, Edit, Send } from 'lucide-react';
import { User, Message } from '../types';

interface DMViewProps {
  currentUser: User;
  users: User[];
  onBack: () => void;
  messages: Record<string, Message[]>;
  onSendMessage: (recipientId: string, text: string) => void;
}

const DMView: React.FC<DMViewProps> = ({ currentUser, users, onBack, messages, onSendMessage }) => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  // Busca mensagens para o chat selecionado usando a chave composta
  const getChatKey = (uid1: string, uid2: string) => [uid1, uid2].sort().join('_');
  
  const chats = users.filter(u => u.id !== currentUser.id).map(u => {
    const key = getChatKey(currentUser.id, u.id);
    const lastMsg = messages[key]?.[0];
    return {
      id: u.id,
      user: u,
      lastMsg: lastMsg?.text || 'Sem mensagens.',
      time: lastMsg?.timestamp || '',
    };
  });

  const handleSend = () => {
    if (!messageText.trim() || !selectedChatId) return;
    onSendMessage(selectedChatId, messageText);
    setMessageText('');
  };

  if (selectedChatId) {
    const chatUser = users.find(u => u.id === selectedChatId)!;
    const chatKey = getChatKey(currentUser.id, selectedChatId);
    const chatHistory = messages[chatKey] || [];

    return (
      <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
        <header className="px-4 py-5 border-b-[3px] border-black flex items-center justify-between bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => setSelectedChatId(null)} className="p-2 border-2 border-black active:bg-gray-100">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-3">
              <img src={chatUser.avatar} className="w-10 h-10 rounded-full border-2 border-black" />
              <div>
                <p className="text-xs font-black uppercase tracking-widest">{chatUser.displayName}</p>
                <p className="text-[9px] font-bold uppercase text-green-600">Online agora</p>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col-reverse no-scrollbar bg-gray-50">
          {chatHistory.map((msg) => {
            const isMine = msg.senderId === currentUser.id;
            return (
              <div 
                key={msg.id} 
                className={`max-w-[85%] p-4 text-[12px] font-bold uppercase tracking-widest border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  isMine ? 'self-end bg-black text-white' : 'self-start bg-white text-black'
                }`}
              >
                {msg.text}
              </div>
            );
          })}
          
          {chatHistory.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full opacity-20 py-20 grayscale">
              <MessageCircleIcon className="w-16 h-16 mb-4" />
              <p className="text-[12px] font-black uppercase tracking-[0.3em]">Nenhuma mensagem ainda</p>
            </div>
          )}
        </div>

        <div className="p-5 border-t-[3px] border-black bg-white flex items-center space-x-4 pb-12">
          <button className="bg-black p-3 rounded-none text-white active:scale-90"><Camera className="w-6 h-6" /></button>
          <div className="flex-1 relative">
            <input 
              type="text" 
              placeholder="DIGITE ALGO..." 
              className="w-full bg-white border-[3px] border-black p-4 pr-14 text-xs font-black uppercase outline-none focus:bg-gray-50"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button onClick={handleSend} className="absolute right-4 top-1/2 -translate-y-1/2">
              <Send className={`w-6 h-6 ${messageText.trim() ? 'text-black' : 'text-gray-200'}`} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="px-6 py-6 border-b-[3px] border-black flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 border-2 border-black active:bg-gray-100"><ArrowLeft className="w-6 h-6" /></button>
          <h2 className="text-sm font-black uppercase tracking-[0.2em]">Direto</h2>
        </div>
        <button className="p-2 border-2 border-black active:bg-gray-100"><Edit className="w-6 h-6" /></button>
      </header>

      <div className="px-6 py-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black" />
          <input 
            type="text" 
            placeholder="PESQUISAR AMIGO..." 
            className="w-full bg-white border-[3px] border-black p-4 pl-12 text-xs font-black uppercase tracking-widest outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="p-6 space-y-6">
          {chats.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => setSelectedChatId(chat.id)} 
              className="flex items-center justify-between cursor-pointer p-4 border-2 border-transparent hover:border-black active:bg-gray-50 transition-all"
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src={chat.user.avatar} className="w-16 h-16 rounded-full border-[3px] border-black" />
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest">{chat.user.displayName}</p>
                  <p className="text-[10px] font-bold uppercase mt-1 text-gray-400 truncate w-44">{chat.lastMsg}</p>
                </div>
              </div>
              <span className="text-[9px] font-black text-gray-300 uppercase">{chat.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const MessageCircleIcon = ({className}: {className?: string}) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
  </svg>
);

export default DMView;
