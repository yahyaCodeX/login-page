import React, { useState } from 'react';
import { Lock, User, ShieldCheck, Users, Mail, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    role: 'USER'
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          roles: [formData.role] // Sending as a list to match Spring Security expectations
        })
      });

      if (response.ok) {
        alert("Registration Successful! Please Login.");
        navigate('/'); // Redirect to login page
      } else {
        alert("Registration Failed. Username might already exist.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full space-y-6 p-10 bg-slate-900 rounded-2xl border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
        
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white tracking-tight">Create Account</h2>
          <p className="mt-2 text-slate-400 text-sm">Join the Secure Degree Vault</p>
        </div>

        {/* Role Toggle */}
        <div className="flex bg-slate-800 p-1 rounded-xl">
          <button 
            type="button"
            onClick={() => setFormData({...formData, role: 'USER'})}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${formData.role === 'USER' ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400'}`}
          >
            User
          </button>
          <button 
            type="button"
            onClick={() => setFormData({...formData, role: 'ADMIN'})}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${formData.role === 'ADMIN' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400'}`}
          >
            Admin
          </button>
        </div>
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="text"
              required
              className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="Username"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="password"
              required
              className="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 text-white rounded-lg focus:ring-2 focus:ring-purple-500 outline-none"
              placeholder="Password"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg transition-all active:scale-95 shadow-lg shadow-purple-900/20"
          >
            Register Now
          </button>
        </form>

        <div className="text-center pt-4">
          <Link to="/" className="text-slate-400 hover:text-purple-400 text-sm flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;