
import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Heart, MessageCircle, Send, Bookmark, CheckCircle2, Play, Pause, Globe, MapPin, Target } from 'lucide-react';
import { Post, Story, AdCampaign } from '../types';
import { db } from '../services/database';

interface FeedViewProps {
  posts: Post[];
  stories?: Story[];
  currentUserCountry?: string;
  onProfileClick: (userId: string) => void;
  onPostClick?: (post: Post) => void;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
}

const FeedView: React.FC<FeedViewProps> = ({ 
  posts, stories = [], currentUserCountry = 'BR', onProfileClick, onPostClick, onLike, onComment 
}) => {
  const [feedMode, setFeedMode] = useState<'LOCAL' | 'GLOBAL'>('LOCAL');
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lógica de Ads no Feed
  const [injectedPosts, setInjectedPosts] = useState<Post[]>([]);

  useEffect(() => {
    const activeAds = db.getAds().filter(ad => ad.status === 'ACTIVE' && ad.viewsDelivered < ad.viewsPurchased);
    const orgPosts = feedMode === 'LOCAL' ? posts.filter(p => p.country === currentUserCountry) : posts;
    
    // Injetar anúncio a cada 3 posts
    let finalFeed: Post[] = [];
    let adIndex = 0;
    
    orgPosts.forEach((post, i) => {
      finalFeed.push(post);
      if ((i + 1) % 3 === 0 && activeAds[adIndex]) {
        const ad = activeAds[adIndex];
        const adPost = posts.find(p => p.id === ad.postId);
        if (adPost) {
          finalFeed.push({ ...adPost, isPromoted: true, adId: ad.id });
          adIndex = (adIndex + 1) % activeAds.length;
        }
      }
    });

    setInjectedPosts(finalFeed);
  }, [posts, feedMode, currentUserCountry]);

  // Observer para contar views de ads
  const adObserver = useRef<IntersectionObserver | null>(null);
  useEffect(() => {
    adObserver.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const adId = entry.target.getAttribute('data-ad-id');
          if (adId) {
            const allAds = db.getAds();
            const updated = allAds.map(ad => {
              if (ad.id === adId) {
                const newDelivered = ad.viewsDelivered + 1;
                return { 
                  ...ad, 
                  viewsDelivered: newDelivered, 
                  status: newDelivered >= ad.viewsPurchased ? 'FINISHED' : ad.status 
                } as AdCampaign;
              }
              return ad;
            });
            db.saveAds(updated);
          }
        }
      });
    }, { threshold: 0.8 });

    return () => adObserver.current?.disconnect();
  }, []);

  const toggleAudio = (post: Post) => {
    if (!post.audioUrl) return;
    if (playingAudioId === post.id) {
      audioRef.current?.pause();
      setPlayingAudioId(null);
    } else {
      if (audioRef.current) audioRef.current.pause();
      audioRef.current = new Audio(post.audioUrl);
      audioRef.current.play();
      setPlayingAudioId(post.id);
    }
  };

  return (
    <div className="flex flex-col bg-white">
      <div className="flex border-b-4 border-black sticky top-[80px] bg-white z-30">
        <button 
          onClick={() => setFeedMode('LOCAL')}
          className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center space-x-2 transition-all ${feedMode === 'LOCAL' ? 'bg-black text-white' : 'bg-white text-black'}`}
        >
          <MapPin className="w-3 h-3" />
          <span>Local ({currentUserCountry})</span>
        </button>
        <button 
          onClick={() => setFeedMode('GLOBAL')}
          className={`flex-1 py-4 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center space-x-2 transition-all ${feedMode === 'GLOBAL' ? 'bg-black text-white' : 'bg-white text-black'}`}
        >
          <Globe className="w-3 h-3" />
          <span>Global</span>
        </button>
      </div>

      <div className="flex flex-col space-y-12 py-8">
        {injectedPosts.length > 0 ? injectedPosts.map((post, index) => (
          <article 
            key={`${post.id}-${index}`} 
            data-ad-id={post.adId}
            ref={(el) => { if (el && post.adId) adObserver.current?.observe(el); }}
            className={`bg-white border-b-4 border-black pb-12 ${post.isPromoted ? 'bg-blue-50/30' : ''}`}
          >
            <div className="flex items-center justify-between px-6 py-5">
              <div className="flex items-center space-x-4 cursor-pointer" onClick={() => onProfileClick(post.userId)}>
                <div className="relative">
                  <img src={post.userAvatar} className="w-12 h-12 rounded-full border-4 border-black p-[1px]" />
                  <span className="absolute -bottom-1 -right-1 bg-black text-white text-[7px] font-black px-1 rounded-none border border-white">{post.country}</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-black uppercase tracking-widest">{post.username}</span>
                    {post.isVerifiedUser && <CheckCircle2 className="w-4 h-4 text-black fill-black" />}
                    {post.isPromoted && (
                      <div className="bg-blue-600 text-white px-2 py-0.5 text-[7px] font-black uppercase tracking-widest flex items-center">
                         <Target className="w-2 h-2 mr-1" /> Promovido
                      </div>
                    )}
                  </div>
                  <span className="text-[8px] font-black text-blue-600 uppercase tracking-widest">{post.category}</span>
                </div>
              </div>
              <button className="p-2"><MoreHorizontal className="w-6 h-6" /></button>
            </div>

            <div className="aspect-square bg-gray-50 border-y-4 border-black relative cursor-pointer" onClick={() => onPostClick?.(post)}>
              <img src={Array.isArray(post.mediaUrl) ? post.mediaUrl[0] : post.mediaUrl} className="w-full h-full object-cover" />
              {post.audioUrl && (
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleAudio(post); }}
                  className="absolute bottom-6 right-6 bg-white border-4 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none"
                >
                  {playingAudioId === post.id ? <Pause className="w-5 h-5" strokeWidth={3} /> : <Play className="w-5 h-5" strokeWidth={3} />}
                </button>
              )}
            </div>

            <div className="px-6 mt-6 flex items-center justify-between">
              <div className="flex items-center space-x-8">
                <button onClick={() => onLike(post.id)}><Heart className={`w-8 h-8 ${post.hasLiked ? 'fill-black' : ''}`} strokeWidth={2.5} /></button>
                <button onClick={() => onPostClick?.(post)}><MessageCircle className="w-8 h-8" strokeWidth={2.5} /></button>
                <button><Send className="w-8 h-8 -rotate-12" strokeWidth={2.5} /></button>
              </div>
              <button><Bookmark className="w-8 h-8" strokeWidth={2.5} /></button>
            </div>

            <div className="px-6 mt-6">
              <p className="text-[10px] font-black uppercase tracking-[0.2em]">{post.likesCount} CURTIDAS</p>
              <div className="mt-4 text-xs font-bold leading-relaxed">
                <span className="font-black mr-2 uppercase">@{post.username}</span>
                <span className="uppercase tracking-wide">{post.caption}</span>
              </div>
            </div>
          </article>
        )) : (
          <div className="py-40 text-center px-10">
            <Globe className="w-16 h-16 mx-auto mb-6 opacity-20" />
            <p className="text-xs font-black uppercase tracking-[0.3em] opacity-40">NADA ENCONTRADO EM {feedMode} NESTE MOMENTO.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedView;
