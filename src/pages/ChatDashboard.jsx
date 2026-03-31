import React, { useState } from 'react';
import { Search, MoreVertical, Phone, Video, Paperclip, Smile, Send, CheckCheck } from 'lucide-react';

const dummyContacts = [
  { id: 1, name: 'Alice Cooper', message: 'Sounds good to me!', time: '10:32 AM', online: true, unread: 2 },
  { id: 2, name: 'Bob Smith', message: 'Are we still on for 5?', time: '09:12 AM', online: false, unread: 0 },
  { id: 3, name: 'Charlie Davis', message: 'Check out this file.', time: 'Yesterday', online: true, unread: 0 },
];

const dummyMessages = [
  { id: 1, text: 'Hey there! How are you doing?', sender: 'them', time: '10:30 AM' },
  { id: 2, text: 'I am doing great, just working on this new project. You?', sender: 'me', time: '10:31 AM' },
  { id: 3, text: 'Sounds good to me!', sender: 'them', time: '10:32 AM' },
];

export default function ChatDashboard() {
  const [activeContact, setActiveContact] = useState(dummyContacts[0]);
  const [messages, setMessages] = useState(dummyMessages);
  const [inputText, setInputText] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if(!inputText.trim()) return;
    setMessages([...messages, { id: Date.now(), text: inputText, sender: 'me', time: 'Just now' }]);
    setInputText('');
  };

  return (
    <div className="w-full h-[100vh] overflow-hidden bg-slate-900 flex text-slate-100 z-0 relative">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] pointer-events-none"></div>

      {/* Sidebar - Contacts */}
      <div className="w-80 md:w-96 glass-panel flex flex-col z-10 shrink-0 h-full">
        {/* Header */}
        <div className="p-5 border-b border-slate-700/50 flex justify-between items-center shrink-0">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Messages</h2>
          <button className="text-slate-400 hover:text-slate-200 transition-colors"><MoreVertical size={20}/></button>
        </div>

        {/* Search */}
        <div className="p-4 shrink-0">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-400 w-4 h-4 transition-colors" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-slate-800/60 border border-slate-700 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-slate-200"
            />
          </div>
        </div>

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto w-full">
          {dummyContacts.map(contact => (
            <div 
              key={contact.id} 
              onClick={() => setActiveContact(contact)}
              className={`flex items-center gap-3 p-4 cursor-pointer transition-all border-l-2 ${activeContact.id === contact.id ? 'bg-slate-800/80 border-indigo-500' : 'border-transparent hover:bg-slate-800/40'}`}
            >
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 flex items-center justify-center font-bold text-lg text-slate-300 shadow-inner">
                  {contact.name.charAt(0)}
                </div>
                {contact.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-semibold text-slate-100 truncate">{contact.name}</h3>
                  <span className="text-xs text-slate-400">{contact.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-sm text-slate-400 truncate">{contact.message}</p>
                  {contact.unread > 0 && (
                    <span className="bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-2">
                      {contact.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col z-10 h-full relative border-l border-slate-800 bg-slate-900/50">
        {/* Chat Header */}
        <div className="glass h-[76px] shrink-0 flex items-center justify-between px-6 border-b border-slate-700/50 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-lg">
                {activeContact.name.charAt(0)}
              </div>
              {activeContact.online && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-slate-800 rounded-full"></div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-slate-100">{activeContact.name}</h3>
              <p className="text-xs text-slate-400">{activeContact.online ? 'Online' : 'Offline'}</p>
            </div>
          </div>
          <div className="flex gap-4 text-slate-400">
            <button className="hover:text-indigo-400 transition-colors bg-slate-800/50 p-2 rounded-full border border-slate-700"><Phone size={18}/></button>
            <button className="hover:text-indigo-400 transition-colors bg-slate-800/50 p-2 rounded-full border border-slate-700"><Video size={18}/></button>
            <button className="hover:text-indigo-400 transition-colors p-2 ml-1"><MoreVertical size={20}/></button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                <div className={`px-5 py-3 ${msg.sender === 'me' ? 'message-bubble-sent' : 'message-bubble-received'}`}>
                  <p className="text-[15px] leading-relaxed max-w-prose">{msg.text}</p>
                </div>
                <div className="flex items-center gap-1 mt-1.5 px-1">
                  <span className="text-[10px] font-medium text-slate-500 tracking-wide">{msg.time}</span>
                  {msg.sender === 'me' && <CheckCheck size={14} className="text-indigo-400" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-4 bg-slate-900/90 backdrop-blur-xl border-t border-slate-800">
          <form onSubmit={handleSend} className="flex items-end gap-3 max-w-5xl mx-auto">
            <div className="flex-1 bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-3xl pb-1 flex flex-col focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:border-indigo-500 transition-all shadow-inner">
              <input 
                type="text" 
                placeholder="Type your message here..." 
                className="w-full bg-transparent text-slate-200 px-5 py-3.5 focus:outline-none placeholder-slate-400 rounded-t-3xl"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <div className="flex justify-between items-center px-4 pb-2 pt-0.5">
                <div className="flex gap-1">
                  <button type="button" className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-700/50 rounded-full transition-all"><Smile size={20}/></button>
                  <button type="button" className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-slate-700/50 rounded-full transition-all"><Paperclip size={20}/></button>
                </div>
              </div>
            </div>
            <button 
              type="submit" 
              className="h-14 w-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white hover:shadow-lg hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all shrink-0 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed group"
              disabled={!inputText.trim()}
            >
              <Send size={22} className="ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
