
import React from 'react';
import { ArrowLeft, User, Mail, ShieldCheck, Trash2, Search, Key, AlertTriangle } from 'lucide-react';
import { User as UserType } from '../types';

interface AdminUsersViewProps {
  users: UserType[];
  onBack: () => void;
  onDeleteUser?: (userId: string) => void;
  onDeleteAllUsers?: () => void;
}

const AdminUsersView: React.FC<AdminUsersViewProps> = ({ users, onBack, onDeleteUser, onDeleteAllUsers }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.displayName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const confirmDeleteAll = () => {
    if (confirm("⚠️ ATENÇÃO CRÍTICA: VOCÊ ESTÁ PRESTES A EXCLUIR TODOS OS USUÁRIOS DA PLATAFORMA. ESTA AÇÃO É IRREVERSÍVEL E TODOS OS DADOS DE PERFIL SERÃO PERDIDOS. CONTINUAR?")) {
      onDeleteAllUsers?.();
    }
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-bottom duration-300">
      <header className="px-6 py-8 border-b-[4px] border-black flex items-center justify-between sticky top-0 bg-white z-20">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-3 border-[3px] border-black active:bg-gray-100 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <ArrowLeft className="w-6 h-6" strokeWidth={3} />
          </button>
          <h2 className="text-sm font-black uppercase tracking-[0.3em] italic">Database Usuários</h2>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={confirmDeleteAll}
            className="bg-red-600 text-white p-3 border-[3px] border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 transition-all"
            title="EXCLUIR TODOS OS USUÁRIOS"
          >
            <AlertTriangle className="w-5 h-5" />
          </button>
          <div className="bg-black text-white px-4 py-2 text-[11px] font-black uppercase tracking-widest border-[3px] border-black">
            {users.length} ATIVOS
          </div>
        </div>
      </header>

      <div className="p-6">
        <div className="relative mb-10">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-black" strokeWidth={3} />
          <input 
            type="text" 
            placeholder="PESQUISAR NO SISTEMA..." 
            className="w-full bg-white border-[4px] border-black p-5 pl-14 text-xs font-black uppercase tracking-widest outline-none focus:bg-gray-50 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] focus:shadow-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="space-y-6">
          {filteredUsers.map(u => (
            <div key={u.id} className="p-6 border-[4px] border-black flex flex-col space-y-4 hover:bg-gray-50 transition-all group relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img src={u.avatar} className="w-14 h-14 rounded-full border-[3px] border-black object-cover" />
                    {u.isAdmin && <ShieldCheck className="absolute -top-1 -right-1 w-5 h-5 text-blue-600 bg-white rounded-full border-2 border-black" />}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[12px] font-black uppercase tracking-widest">{u.displayName}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">@{u.username}</p>
                  </div>
                </div>
                
                {!u.isAdmin && (
                  <button 
                    onClick={() => onDeleteUser && onDeleteUser(u.id)}
                    className="p-3 text-red-600 border-[3px] border-transparent hover:border-red-600 transition-all active:bg-red-50"
                  >
                    <Trash2 className="w-6 h-6" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2 border-t-2 border-gray-100">
                <div className="flex items-center text-[10px] font-bold text-gray-500 lowercase">
                  <Mail className="w-3.5 h-3.5 mr-2 text-black" /> {u.email}
                </div>
                <div className="flex items-center text-[10px] font-black text-black uppercase tracking-widest">
                  <Key className="w-3.5 h-3.5 mr-2 text-black" /> Senha: <span className="ml-2 bg-black text-white px-2 py-0.5">{u.password || 'MOCK/SEM SENHA'}</span>
                </div>
              </div>
              
              {u.isAdmin && (
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[8px] font-black px-4 py-1 rotate-45 translate-x-4 translate-y-2 uppercase">
                  Root
                </div>
              )}
            </div>
          ))}

          {filteredUsers.length === 0 && (
            <div className="py-24 text-center grayscale opacity-30">
              <User className="w-20 h-20 mx-auto mb-6" strokeWidth={3} />
              <p className="text-sm font-black uppercase tracking-[0.4em]">Nenhum registro encontrado</p>
            </div>
          )}
        </div>
      </div>
      <div className="pb-20"></div>
    </div>
  );
};

export default AdminUsersView;
