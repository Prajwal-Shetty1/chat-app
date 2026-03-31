import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MessageSquare, Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleRegister = (e) => {
    e.preventDefault();
    if(username && email && password) navigate('/chat');
  };

  return (
    <div className="w-full h-full min-h-full flex items-center justify-center relative bg-slate-900 z-0">
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-indigo-600/30 rounded-full blur-[120px] -z-10"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] -z-10"></div>

      <div className="w-full max-w-md p-8 glass rounded-3xl z-10 mx-5 relative shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500"></div>

        <div className="flex justify-center mb-8 mt-2">
          <div className="bg-slate-800/80 p-3 rounded-2xl shadow-lg border border-slate-700/50">
            <MessageSquare className="w-8 h-8 text-purple-400" />
          </div>
        </div>
        
        <h2 className="text-3xl font-bold text-center text-white mb-2">Create Account</h2>
        <p className="text-center text-slate-400 mb-8 font-medium">Join the Ethereal Chat</p>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-purple-400 transition-colors">
              <User className="h-5 w-5" />
            </div>
            <input 
              type="text" 
              className="input-base pl-12" 
              placeholder="Username" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-400 transition-colors">
              <Mail className="h-5 w-5" />
            </div>
            <input 
              type="email" 
              className="input-base pl-12" 
              placeholder="Email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-400 transition-colors">
              <Lock className="h-5 w-5" />
            </div>
            <input 
              type="password" 
              className="input-base pl-12" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary group flex justify-center items-center gap-2 mt-4">
            <span>Sign Up</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="mt-8 text-center text-slate-400 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
