
import React, { useState, useRef } from 'react';
import { User } from '../types';
import { Camera, X, Briefcase, UserCircle, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';

interface EditProfileViewProps {
  user: User;
  onSave: (user: User) => void;
  onCancel: () => void;
}

const EditProfileView: React.FC<EditProfileViewProps> = ({ user, onSave, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<{ displayName?: string; bio?: string }>({});
  
  const [formData, setFormData] = useState({
    displayName: user.displayName || '',
    bio: user.bio || '',
    avatar: user.avatar || '',
    isProfessional: !!user.isProfessional
  });

  const validate = () => {
    const newErrors: { displayName?: string; bio?: string } = {};
    
    if (formData.displayName.trim().length < 3) {
      newErrors.displayName = 'O NOME DEVE TER PELO MENOS 3 CARACTERES.';
    } else if (formData.displayName.trim().length > 30) {
      newErrors.displayName = 'O NOME É MUITO LONGO (MÁX 30).';
    }

    if (formData.bio.trim().length > 150) {
      newErrors.bio = 'A BIO NÃO PODE EXCEDER 150 CARACTERES.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const MAX_SIZE = 100 * 1024 * 1024; // 100MB
      if (file.size > MAX_SIZE) {
        alert("A foto excede o limite de 100MB!");
        return;
      }
      
      setIsProcessing(true);
      const reader = new FileReader();
      
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 600;
          const MAX_HEIGHT = 600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const optimizedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
            setFormData(prev => ({ ...prev, avatar: optimizedDataUrl }));
          }
          setIsProcessing(false);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!validate()) return;
    
    setIsSaving(true);
    // Simula processamento de rede para UX premium
    setTimeout(() => {
      onSave({
        ...user,
        displayName: formData.displayName.trim().toUpperCase(),
        bio: formData.bio.trim(),
        avatar: formData.avatar,
        isProfessional: formData.isProfessional
      });
      setIsSaving(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
      <header className="flex items-center justify-between px-6 py-5 border-b-2 border-black sticky top-0 bg-white z-20">
        <button onClick={onCancel} className="text-black transition-transform active:scale-90"><X className="w-6 h-6" /></button>
        <h2 className="text-xs font-black uppercase tracking-[0.3em]">Editar Perfil</h2>
        <button 
          onClick={handleSave} 
          disabled={isSaving || isProcessing}
          className="text-black font-black text-xs uppercase tracking-widest disabled:opacity-20 flex items-center transition-all"
        >
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : 'Confirmar'}
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-8">
        <div className="flex flex-col items-center mb-12">
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          <div 
            className="relative cursor-pointer group" 
            onClick={() => !isProcessing && fileInputRef.current?.click()}
          >
            <div className={`w-28 h-28 rounded-full p-1 border-2 border-black transition-all ${isProcessing ? 'opacity-30' : 'group-hover:scale-105'}`}>
              <img src={formData.avatar || 'https://via.placeholder.com/150'} className="w-full h-full rounded-full object-cover bg-gray-50" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <div className="bg-black/60 p-3 rounded-full text-white">
                  {isProcessing ? <Loader2 className="w-6 h-6 animate-spin" /> : <Camera className="w-6 h-6" />}
               </div>
            </div>
          </div>
          <p className="mt-4 text-[9px] font-black uppercase tracking-[0.4em] text-gray-300">Alterar Imagem de Exibição</p>
        </div>

        <div className="space-y-10">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase tracking-widest text-black">Nome de Exibição</label>
              <span className={`text-[8px] font-bold ${formData.displayName.length > 30 ? 'text-red-500' : 'text-gray-300'}`}>
                {formData.displayName.length}/30
              </span>
            </div>
            <div className={`relative border-2 transition-all p-1 ${errors.displayName ? 'border-red-500' : 'border-black'}`}>
              <input 
                type="text" 
                value={formData.displayName} 
                onChange={(e) => setFormData({...formData, displayName: e.target.value})}
                className="w-full py-3 px-4 outline-none text-xs font-bold uppercase tracking-wider bg-transparent"
                placeholder="DIGITE SEU NOME..."
              />
              {errors.displayName && (
                <div className="absolute -bottom-6 left-0 flex items-center text-[8px] text-red-500 font-black uppercase tracking-widest">
                  <AlertCircle className="w-3 h-3 mr-1" /> {errors.displayName}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase tracking-widest text-black">Biografia</label>
              <span className={`text-[8px] font-bold ${formData.bio.length > 150 ? 'text-red-500' : 'text-gray-300'}`}>
                {formData.bio.length}/150
              </span>
            </div>
            <div className={`relative border-2 transition-all p-1 ${errors.bio ? 'border-red-500' : 'border-black'}`}>
              <textarea 
                value={formData.bio} 
                onChange={(e) => setFormData({...formData, bio: e.target.value})}
                className="w-full h-32 py-3 px-4 outline-none text-xs font-bold uppercase tracking-wider leading-relaxed bg-transparent resize-none"
                placeholder="CONTE-NOS MAIS SOBRE VOCÊ..."
              />
              {errors.bio && (
                <div className="absolute -bottom-6 left-0 flex items-center text-[8px] text-red-500 font-black uppercase tracking-widest">
                  <AlertCircle className="w-3 h-3 mr-1" /> {errors.bio}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4">
             <button 
               onClick={() => setFormData(prev => ({ ...prev, isProfessional: !prev.isProfessional }))}
               className={`w-full py-5 border-2 border-black flex items-center justify-center space-x-3 transition-all active:scale-95 ${formData.isProfessional ? 'bg-black text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)]' : 'bg-white text-black'}`}
             >
               {formData.isProfessional ? <Briefcase className="w-4 h-4" /> : <UserCircle className="w-4 h-4" />}
               <span className="text-[10px] font-black uppercase tracking-[0.2em]">
                 {formData.isProfessional ? 'CONTA PROFISSIONAL ATIVA' : 'MUDAR PARA CONTA PROFISSIONAL'}
               </span>
               {formData.isProfessional && <CheckCircle2 className="w-4 h-4 text-green-400" fill="currentColor" />}
             </button>
             <p className="mt-4 text-[8px] text-gray-400 font-bold text-center uppercase tracking-widest leading-loose">
               {formData.isProfessional 
                 ? 'SUA CONTA AGORA TEM ACESSO A MÉTRICAS DE ENGAJAMENTO E FERRAMENTAS DE NEGÓCIO.' 
                 : 'CONTAS PESSOAIS SÃO IDEAIS PARA COMPARTILHAMENTO PRIVADO E CONEXÃO COM AMIGOS.'}
             </p>
          </div>
        </div>
      </div>

      {isSaving && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-[100] flex flex-col items-center justify-center animate-in fade-in duration-300">
           <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mb-6"></div>
           <p className="text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Sincronizando Dados...</p>
        </div>
      )}
    </div>
  );
};

export default EditProfileView;
