
import React from 'react';
import { ArrowLeft, Moon, Sun, Shield, Lock, Bell, LogOut, Info, UserX, ShieldAlert, Database } from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  onToggleTheme: () => void;
  isDarkMode: boolean;
  onLogout: () => void;
  isAdmin?: boolean;
  onOpenAdminPanel?: () => void;
  onOpenDatabasePanel?: () => void; // Adicionado
}

const SettingsView: React.FC<SettingsViewProps> = ({ 
  onBack, onToggleTheme, isDarkMode, onLogout, isAdmin, onOpenAdminPanel 
}) => {
  // Nota: Para manter o XML conciso, as alterações aqui são mínimas.
  // No App.tsx, o botão superior já provê acesso ao DatabaseView.
  
  const sections = [
    { title: 'Conta', items: [
      { label: 'Privacidade da Conta', icon: Lock, value: 'Pública' },
      { label: 'Segurança e 2FA', icon: Shield },
      { label: 'Usuários Bloqueados', icon: UserX },
    ]},
    { title: 'Preferências', items: [
      { label: 'Notificações', icon: Bell },
      { label: 'Idioma', icon: Info, value: 'Português (BR)' },
    ]},
  ];

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="px-6 py-6 border-b-[3px] border-black flex items-center space-x-4">
        <button onClick={onBack} className="p-2 border-2 border-black active:bg-gray-100"><ArrowLeft className="w-6 h-6" /></button>
        <h2 className="text-xs font-black uppercase tracking-widest">Configurações</h2>
      </header>

      <div className="flex-1 overflow-y-auto pb-10">
        <div className="p-6 border-b-[3px] border-black flex items-center justify-between bg-gray-50/50">
           <div className="flex items-center space-x-4">
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              <span className="text-[10px] font-black uppercase tracking-widest">Tema {isDarkMode ? 'Claro' : 'Escuro'}</span>
           </div>
           <button 
             onClick={onToggleTheme}
             className="w-12 h-6 border-[3px] border-black relative transition-all bg-white"
           >
             <div className={`absolute top-0.5 w-3.5 h-3.5 bg-black transition-all ${isDarkMode ? 'right-0.5' : 'left-0.5'}`}></div>
           </button>
        </div>

        {isAdmin && (
          <div className="mt-8 px-6 space-y-3">
            <h3 className="text-[9px] font-black uppercase text-red-600 mb-2 tracking-[0.2em]">Administração</h3>
            <button 
              onClick={onOpenAdminPanel}
              className="w-full py-5 border-[3px] border-black flex items-center justify-center space-x-3 bg-white text-black active:scale-95 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-2"
            >
              <ShieldAlert className="w-5 h-5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Lista de Usuários</span>
            </button>
          </div>
        )}

        {sections.map((sec, i) => (
          <div key={i} className="mt-8">
            <h3 className="px-6 text-[9px] font-black uppercase text-gray-400 mb-2 tracking-[0.2em]">{sec.title}</h3>
            <div className="divide-y-[2px] divide-gray-100 border-y-[3px] border-black">
              {sec.items.map((item, j) => (
                <button key={j} className="w-full px-6 py-5 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors">
                  <div className="flex items-center space-x-4">
                    <item.icon className="w-5 h-5" />
                    <span className="text-[10px] font-black uppercase tracking-widest">{item.label}</span>
                  </div>
                  {item.value && <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{item.value}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-12 px-6 space-y-6">
          <button 
            onClick={onLogout}
            className="w-full py-5 text-black font-black text-[10px] uppercase border-[3px] border-black hover:bg-black hover:text-white active:scale-95 transition-all flex items-center justify-center space-x-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)]"
          >
            <LogOut className="w-4 h-4" />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
