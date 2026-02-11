
import React, { useState } from 'react';
import { ChevronLeft, CheckCircle, Eye, EyeOff, Globe } from 'lucide-react';
import { AVAILABLE_COUNTRIES } from '../services/database';

interface LoginViewProps {
  onLogin: (email: string, pass: string) => void;
  onRegister: (name: string, username: string, email: string, pass: string, country: string) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [country, setCountry] = useState('BR');
  const [showPassword, setShowPassword] = useState(false);

  const handleAction = () => {
    if (mode === 'login') {
      onLogin(email.trim(), password.trim());
    } else {
      onRegister(name.trim(), username.trim(), email.trim(), password.trim(), country);
    }
  };

  const inputStyle = "w-full px-6 py-5 border-[3px] border-black text-xs font-black uppercase tracking-widest mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] outline-none focus:bg-gray-50";
  const labelStyle = "text-[11px] font-black uppercase tracking-widest text-blue-600 mb-2 block";

  return (
    <div className="flex flex-col h-screen bg-white px-8 justify-center relative">
      <div className="mb-14 text-center">
        <h1 className="text-8xl font-black italic tracking-tighter">JPX</h1>
        <p className="text-[10px] font-black uppercase tracking-[0.6em] text-gray-300">Global Engine</p>
      </div>

      <div className="w-full max-w-sm mx-auto space-y-6">
        {mode === 'register' && (
          <>
            <div>
              <label className={labelStyle}>Nome Completo</label>
              <input type="text" className={inputStyle} value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label className={labelStyle}>País de Origem</label>
              <select className={inputStyle} value={country} onChange={e => setCountry(e.target.value)}>
                {AVAILABLE_COUNTRIES.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select>
            </div>
          </>
        )}
        <div>
          <label className={labelStyle}>Usuário ou Email</label>
          <input type="text" className={inputStyle} value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label className={labelStyle}>Senha</label>
          <input type={showPassword ? "text" : "password"} className={inputStyle} value={password} onChange={e => setPassword(e.target.value)} />
        </div>

        <button onClick={handleAction} className="w-full bg-black text-white py-6 text-xs font-black uppercase tracking-[0.4em] border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,0.1)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all">
          {mode === 'login' ? 'Entrar Agora' : 'Criar Conta Global'}
        </button>

        <p className="text-center text-[10px] font-black uppercase text-gray-400">
          {mode === 'login' ? 'NOVO POR AQUI?' : 'JÁ TEM CONTA?'}
          <span onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-blue-600 ml-2 cursor-pointer underline decoration-2">
            {mode === 'login' ? 'CRIAR CONTA' : 'FAZER LOGIN'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginView;
