import React, { useState } from 'react';
import { Lock, User, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('USER'); // Default to USER

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full space-y-6 p-10 bg-slate-900 rounded-2xl border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.2)]">
        
        {/* Role Selector Header */}
        <div className="flex bg-slate-800 p-1 rounded-xl mb-6">
          <button 
            onClick={() => setRole('USER')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${role === 'USER' ? 'bg-cyan-600 text-white shadow-lg' : 'text-slate-400'}`}
          >
            <Users size={18} /> User Portal
          </button>
          <button 
            onClick={() => setRole('ADMIN')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-all ${role === 'ADMIN' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400'}`}
          >
            <ShieldCheck size={18} /> Admin Portal
          </button>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-white uppercase tracking-widest">
            {role} LOGIN
          </h2>
        </div>
        
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(username, password, role); }}>
          <div className="relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="text"
              className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="password"
              className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 font-bold rounded-lg transition-all active:scale-95 ${role === 'ADMIN' ? 'bg-red-600 hover:bg-red-500' : 'bg-cyan-600 hover:bg-cyan-500'} text-white`}
          >
            Enter Portal
          </button>
        </form>
    
<div className="text-center mt-6">
  <p className="text-slate-400 text-sm">
    Don't have an account? <Link to="/register" className="text-cyan-400 hover:underline">Sign Up</Link>
  </p>
</div>
      </div>
    </div>

  );
};


export default Login;