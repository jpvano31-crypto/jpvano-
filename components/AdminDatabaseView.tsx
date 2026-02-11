
import React, { useState } from 'react';
import { ArrowLeft, Database, RefreshCw, Download, Terminal, HardDrive, ShieldAlert } from 'lucide-react';
import { db } from '../services/database';

interface AdminDatabaseViewProps {
  onBack: () => void;
}

const AdminDatabaseView: React.FC<AdminDatabaseViewProps> = ({ onBack }) => {
  const [dataDump] = useState(db.getFullDump());
  const [activeCollection, setActiveCollection] = useState<keyof typeof dataDump>('users');

  const handleReset = () => {
    if (confirm('ATENÇÃO: VOCÊ IRÁ APAGAR TODOS OS DADOS DO SISTEMA E VOLTAR PARA O MOCK INICIAL. CONTINUAR?')) {
      db.resetDatabase();
    }
  };

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dataDump, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "jpvano_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="flex flex-col h-full bg-black text-green-500 font-mono animate-in slide-in-from-bottom duration-500">
      <header className="px-6 py-6 border-b-2 border-green-500 flex items-center justify-between bg-black sticky top-0 z-50">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 border-2 border-green-500 active:bg-green-500 active:text-black">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-2">
            <HardDrive className="w-5 h-5" />
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em]">System Explorer v4.0</h2>
          </div>
        </div>
        <div className="flex space-x-3">
          <button onClick={handleDownload} className="p-2 border-2 border-green-500 hover:bg-green-500 hover:text-black"><Download className="w-4 h-4" /></button>
          <button onClick={handleReset} className="p-2 border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white"><RefreshCw className="w-4 h-4" /></button>
        </div>
      </header>

      <div className="flex bg-black border-b-2 border-green-500 overflow-x-auto no-scrollbar">
        {(Object.keys(dataDump) as Array<keyof typeof dataDump>).map((key) => (
          <button 
            key={key}
            onClick={() => setActiveCollection(key)}
            className={`px-6 py-4 text-[9px] font-black uppercase tracking-widest border-r-2 border-green-500 whitespace-nowrap transition-all ${activeCollection === key ? 'bg-green-500 text-black' : 'text-green-500 hover:bg-green-900/30'}`}
          >
            {key} ({Array.isArray(dataDump[key]) ? (dataDump[key] as any[]).length : Object.keys(dataDump[key]).length})
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-6 bg-[#0a0a0a] relative">
        <div className="absolute top-4 right-4 opacity-20 pointer-events-none">
           <Terminal className="w-32 h-32" />
        </div>
        
        <pre className="text-[10px] leading-relaxed break-all">
          <code className="text-green-400">
            {JSON.stringify(dataDump[activeCollection], null, 2)}
          </code>
        </pre>
      </div>

      <footer className="p-6 border-t-2 border-green-500 bg-black">
         <div className="flex items-center space-x-3 text-[8px] uppercase font-black opacity-60">
            <ShieldAlert className="w-4 h-4" />
            <span>Acesso Root: João Paulo (Admin) | Local: Browser Storage (IndexedDB Mock)</span>
         </div>
      </footer>
    </div>
  );
};

export default AdminDatabaseView;
