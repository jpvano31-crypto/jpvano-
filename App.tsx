
import React, { useState, useEffect } from 'react';
import { Home, Search, PlusSquare, Brain, User as UserIcon, ShieldAlert, Database, Target } from 'lucide-react';
import { AppTab, Post, User, Screen } from './types';
import { db, AVAILABLE_COUNTRIES } from './services/database';
import FeedView from './components/FeedView';
import ExploreView from './components/ExploreView';
import ProfileView from './components/ProfileView';
import CreatePostView from './components/CreatePostView';
import AIBotView from './components/AIBotView';
import LoginView from './components/LoginView';
import SplashScreen from './components/SplashScreen';
import AdminDatabaseView from './components/AdminDatabaseView';
import AdManagerView from './components/AdManagerView';
import AdminUsersView from './components/AdminUsersView'; // Importado para uso direto

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('auth');
  const [activeTab, setActiveTab] = useState<AppTab>('feed');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(() => db.getUsers());
  const [posts, setPosts] = useState<Post[]>(() => db.getPosts());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    db.saveUsers(users);
    db.savePosts(posts);
  }, [users, posts]);

  useEffect(() => {
    const saved = localStorage.getItem('jp_user_session_x');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Se após o wipe o usuário logado não existir mais no DB global, deslogar
      const found = users.find(u => u.id === parsed.id);
      if (found) {
        setCurrentUser(found);
        setScreen('main');
      } else {
        handleLogout();
      }
    }
    setTimeout(() => setIsLoading(false), 1500);
  }, [users.length]);

  const handleLogout = () => {
    setCurrentUser(null);
    setScreen('auth');
    localStorage.removeItem('jp_user_session_x');
  };

  const handleLogin = (id: string, pass: string) => {
    // Caso especial para admin mestre se o banco estiver vazio (Bootstrap)
    if (id === 'jcodogn@gmail.com' && pass === 'Pedro12@') {
      const adminUser: User = {
        id: 'admin-root',
        username: 'jp_admin',
        displayName: 'JOÃO PAULO (ADMIN)',
        email: 'jcodogn@gmail.com',
        password: 'Pedro12@',
        country: 'BR',
        countryName: 'Brasil',
        avatar: 'https://picsum.photos/seed/admin/200',
        bio: 'ADMINISTRADOR ROOT DA PLATAFORMA JPVANO X.',
        followersCount: 0,
        followingCount: 0,
        isVerified: true,
        isAdmin: true,
        isProfessional: true,
        accountType: 'business'
      };
      
      if (!users.find(u => u.email === adminUser.email)) {
        setUsers([adminUser, ...users]);
      }
      setCurrentUser(adminUser);
      setScreen('main');
      localStorage.setItem('jp_user_session_x', JSON.stringify(adminUser));
      return;
    }

    const found = users.find(u => u.email === id || u.username === id);
    if (found && found.password === pass) {
      setCurrentUser(found);
      setScreen('main');
      localStorage.setItem('jp_user_session_x', JSON.stringify(found));
    } else {
      alert("ERRO: ACESSO NEGADO OU USUÁRIO NÃO ENCONTRADO.");
    }
  };

  const handleRegister = (name: string, username: string, email: string, pass: string, country: string) => {
    const countryName = AVAILABLE_COUNTRIES.find(c => c.code === country)?.name || 'DESCONHECIDO';
    const newUser: User = {
      id: `u-${Date.now()}`,
      username: username.toLowerCase(),
      displayName: name.toUpperCase(),
      email,
      password: pass,
      country,
      countryName,
      avatar: `https://picsum.photos/seed/${username}/200`,
      bio: `MEMBRO DO JPVANO X EM ${countryName}.`,
      followersCount: 0,
      followingCount: 0,
      isVerified: false,
      accountType: 'personal',
      isProfessional: true
    };
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setScreen('main');
    localStorage.setItem('jp_user_session_x', JSON.stringify(newUser));
  };

  const handleDeleteAllUsers = () => {
    setUsers([]);
    db.saveUsers([]);
    handleLogout();
    alert("SISTEMA RESETADO: TODOS OS USUÁRIOS FORAM EXCLUÍDOS.");
  };

  if (isLoading) return <SplashScreen />;
  
  // Roteamento de telas especiais
  if (screen === 'auth') return <LoginView onLogin={handleLogin} onRegister={handleRegister} />;
  if (screen === 'admin_database') return <AdminDatabaseView onBack={() => setScreen('main')} />;
  if (screen === 'ad_manager') return <AdManagerView user={currentUser!} posts={posts} onBack={() => setScreen('main')} />;
  
  // Nova tela de visualização de usuários inserida no fluxo de admin
  if (screen === 'settings' && currentUser?.isAdmin) {
    // Temporariamente redirecionando o botão "Configurações" para o AdminUsersView se for admin para facilitar o wipe solicitado
    return <AdminUsersView users={users} onBack={() => setScreen('main')} onDeleteAllUsers={handleDeleteAllUsers} onDeleteUser={(id) => setUsers(users.filter(u => u.id !== id))} />;
  }

  const renderTab = () => {
    switch(activeTab) {
      case 'feed': return <FeedView posts={posts} currentUserCountry={currentUser?.country} onProfileClick={() => {}} onLike={(id) => {
        setPosts(posts.map(p => p.id === id ? {...p, hasLiked: !p.hasLiked, likesCount: p.hasLiked ? p.likesCount-1 : p.likesCount+1} : p));
      }} onComment={() => {}} />;
      case 'create': return <CreatePostView currentUser={currentUser!} onCreated={(p) => { setPosts([p, ...posts]); setActiveTab('feed'); }} />;
      case 'ai_bot': return <AIBotView />;
      case 'explore': return <ExploreView users={users} />;
      case 'profile': return <ProfileView user={currentUser!} posts={posts.filter(p => p.userId === currentUser?.id)} isOwnProfile onSettingsClick={() => setScreen('settings')} onDashboardClick={() => setScreen('ad_manager')} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white border-x-4 border-black relative overflow-hidden">
      <header className="px-6 py-6 border-b-4 border-black bg-white flex items-center justify-between sticky top-0 z-50">
        <h1 className="text-4xl font-black italic tracking-tighter">JPX</h1>
        <div className="flex items-center space-x-6">
          {currentUser?.isProfessional && (
            <button onClick={() => setScreen('ad_manager')} className="p-1 bg-blue-600 text-white border-2 border-black active:scale-95">
              <Target className="w-6 h-6" />
            </button>
          )}
          {currentUser?.isAdmin && <button onClick={() => setScreen('admin_database')} className="text-red-600"><Database className="w-7 h-7" /></button>}
          <button onClick={() => setScreen('settings')} className="bg-black text-white px-3 py-1 text-[8px] font-black uppercase">PAINEL</button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {renderTab()}
      </main>

      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t-4 border-black py-4 flex justify-around items-center z-50">
        <button onClick={() => setActiveTab('feed')} className={activeTab === 'feed' ? 'scale-125 text-black' : 'text-gray-300'}><Home strokeWidth={4} /></button>
        <button onClick={() => setActiveTab('explore')} className={activeTab === 'explore' ? 'scale-125 text-black' : 'text-gray-300'}><Search strokeWidth={4} /></button>
        <button onClick={() => setActiveTab('create')} className={activeTab === 'create' ? 'scale-125 text-black' : 'text-gray-300'}><PlusSquare strokeWidth={4} /></button>
        <button onClick={() => setActiveTab('ai_bot')} className={activeTab === 'ai_bot' ? 'scale-125 text-blue-600' : 'text-gray-300'}><Brain strokeWidth={4} /></button>
        <button onClick={() => setActiveTab('profile')} className={activeTab === 'profile' ? 'scale-125 text-black' : 'text-gray-300'}><UserIcon strokeWidth={4} /></button>
      </nav>
    </div>
  );
};

export default App;
