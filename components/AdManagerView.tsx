
import React, { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, DollarSign, Target, Play, Pause, X, Plus, Info, Globe, Eye } from 'lucide-react';
import { User, Post, AdCampaign } from '../types';
import { db, ADS_CONFIG } from '../services/database';

interface AdManagerViewProps {
  user: User;
  posts: Post[];
  onBack: () => void;
}

const AdManagerView: React.FC<AdManagerViewProps> = ({ user, posts, onBack }) => {
  const [ads, setAds] = useState<AdCampaign[]>(() => db.getAds().filter(a => a.userId === user.id));
  const [view, setView] = useState<'LIST' | 'CREATE'>('LIST');
  
  // Create Form State
  const [selectedPostId, setSelectedPostId] = useState<string>('');
  const [budget, setBudget] = useState<number>(ADS_CONFIG.MIN_BUDGET);

  const userPosts = posts.filter(p => p.userId === user.id);

  const handleCreate = () => {
    if (budget < ADS_CONFIG.MIN_BUDGET) {
      alert(`ORÇAMENTO MÍNIMO: R$ ${ADS_CONFIG.MIN_BUDGET.toFixed(2)}`);
      return;
    }
    if (!selectedPostId) {
      alert("SELECIONE UM POST PARA PROMOVER.");
      return;
    }

    const views = Math.floor(budget / ADS_CONFIG.COST_PER_VIEW);
    const newAd: AdCampaign = {
      id: `ad-${Date.now()}`,
      userId: user.id,
      postId: selectedPostId,
      totalBudget: budget,
      costPerView: ADS_CONFIG.COST_PER_VIEW,
      viewsPurchased: views,
      viewsDelivered: 0,
      status: 'ACTIVE',
      startDate: new Date().toISOString(),
      targetCountry: user.country
    };

    const allAds = [...db.getAds(), newAd];
    db.saveAds(allAds);
    setAds(allAds.filter(a => a.userId === user.id));
    setView('LIST');
    alert("CAMPANHA ATIVADA COM SUCESSO!");
  };

  const toggleStatus = (id: string) => {
    const updated = db.getAds().map(a => {
      if (a.id === id) {
        const newStatus = a.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
        return { ...a, status: newStatus as any };
      }
      return a;
    });
    db.saveAds(updated);
    setAds(updated.filter(a => a.userId === user.id));
  };

  return (
    <div className="flex flex-col h-full bg-white animate-in slide-in-from-bottom duration-300">
      <header className="px-6 py-6 border-b-4 border-black flex items-center justify-between sticky top-0 bg-white z-20">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-2 border-2 border-black active:bg-gray-100"><ArrowLeft className="w-5 h-5" /></button>
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em]">Gerenciador de Ads</h2>
        </div>
        {view === 'LIST' && (
          <button onClick={() => setView('CREATE')} className="bg-black text-white p-2 border-2 border-black active:scale-90 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <Plus className="w-5 h-5" />
          </button>
        )}
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
        {view === 'LIST' ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 border-4 border-black bg-blue-50">
                <p className="text-[8px] font-black uppercase text-blue-600 mb-1">Investimento Total</p>
                <p className="text-xl font-black">R$ {ads.reduce((acc, curr) => acc + curr.totalBudget, 0).toFixed(2)}</p>
              </div>
              <div className="p-6 border-4 border-black bg-green-50">
                <p className="text-[8px] font-black uppercase text-green-600 mb-1">Visualizações</p>
                <p className="text-xl font-black">{ads.reduce((acc, curr) => acc + curr.viewsDelivered, 0)}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Suas Campanhas</h3>
              {ads.length === 0 ? (
                <div className="py-20 text-center border-4 border-dashed border-gray-200">
                   <Target className="w-12 h-12 mx-auto mb-4 opacity-10" />
                   <p className="text-[10px] font-black uppercase opacity-20">Nenhuma campanha ativa</p>
                </div>
              ) : (
                ads.map(ad => {
                  const post = posts.find(p => p.id === ad.postId);
                  const progress = (ad.viewsDelivered / ad.viewsPurchased) * 100;
                  return (
                    <div key={ad.id} className="p-5 border-4 border-black space-y-4 relative overflow-hidden">
                      <div className="flex items-center space-x-4">
                        <img src={Array.isArray(post?.mediaUrl) ? post?.mediaUrl[0] : post?.mediaUrl as string} className="w-12 h-12 object-cover border-2 border-black" />
                        <div className="flex-1">
                          <p className="text-[10px] font-black uppercase truncate max-w-[150px]">{post?.caption || 'Sem legenda'}</p>
                          <p className="text-[8px] font-bold text-gray-400 uppercase">ID: {ad.id}</p>
                        </div>
                        <div className={`px-2 py-1 text-[7px] font-black border-2 border-black ${ad.status === 'ACTIVE' ? 'bg-green-500' : 'bg-yellow-500'}`}>
                          {ad.status}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-[8px] font-black uppercase">
                          <span>Entrega: {ad.viewsDelivered} / {ad.viewsPurchased}</span>
                          <span>{progress.toFixed(1)}%</span>
                        </div>
                        <div className="h-3 border-2 border-black bg-gray-100 p-0.5">
                           <div className="h-full bg-black transition-all" style={{ width: `${Math.min(progress, 100)}%` }}></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                         <div className="flex items-center space-x-2">
                            <DollarSign className="w-3 h-3" />
                            <span className="text-[10px] font-black">R$ {(ad.totalBudget - (ad.viewsDelivered * ad.costPerView)).toFixed(2)} RESTANTE</span>
                         </div>
                         <button 
                           onClick={() => toggleStatus(ad.id)}
                           disabled={ad.status === 'FINISHED'}
                           className="p-2 border-2 border-black active:bg-gray-100 disabled:opacity-30"
                         >
                           {ad.status === 'ACTIVE' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                         </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        ) : (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-600">1. Selecione a Publicação</label>
              <div className="grid grid-cols-3 gap-2">
                {userPosts.map(p => (
                  <div 
                    key={p.id} 
                    onClick={() => setSelectedPostId(p.id)}
                    className={`aspect-square border-4 cursor-pointer relative ${selectedPostId === p.id ? 'border-blue-600' : 'border-black opacity-50'}`}
                  >
                    <img src={Array.isArray(p.mediaUrl) ? p.mediaUrl[0] : p.mediaUrl as string} className="w-full h-full object-cover" />
                    {selectedPostId === p.id && <div className="absolute top-1 right-1 bg-blue-600 text-white p-0.5"><Target className="w-3 h-3" /></div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-600">2. Orçamento Total (R$)</label>
              <div className="relative">
                <input 
                  type="number" 
                  step="0.5"
                  min={ADS_CONFIG.MIN_BUDGET}
                  value={budget}
                  onChange={(e) => setBudget(parseFloat(e.target.value))}
                  className="w-full border-4 border-black p-6 text-2xl font-black outline-none focus:bg-blue-50"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-end">
                   <span className="text-[8px] font-black uppercase text-gray-400">Alcance Estimado</span>
                   <span className="text-xs font-black text-blue-600">{(budget / ADS_CONFIG.COST_PER_VIEW).toLocaleString()} VIEWS</span>
                </div>
              </div>
              <p className="text-[8px] font-black uppercase text-gray-400 italic">Mínimo aceitável: R$ {ADS_CONFIG.MIN_BUDGET.toFixed(2)} | Custo por View: R$ {ADS_CONFIG.COST_PER_VIEW.toFixed(2)}</p>
            </div>

            <div className="p-6 bg-black text-white space-y-4">
               <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-blue-400" />
                  <span className="text-[10px] font-black uppercase">Segmentação: {user.countryName} (Local)</span>
               </div>
               <div className="flex items-center space-x-3">
                  <Eye className="w-5 h-5 text-green-400" />
                  <span className="text-[10px] font-black uppercase">Entrega gradual no feed principal</span>
               </div>
               <button 
                 onClick={handleCreate}
                 className="w-full bg-white text-black py-5 font-black text-xs uppercase border-4 border-white active:scale-95 transition-all mt-4"
               >
                 Confirmar e Pagar
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdManagerView;
