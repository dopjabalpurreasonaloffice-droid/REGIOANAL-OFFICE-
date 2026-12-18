import React, { useState, useEffect, useRef } from 'react';
import { User, LogIn, ChevronDown, Lock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';

export const GovernmentHeader = ({ showNav = true, showMarquee = true }: { showNav?: boolean; showMarquee?: boolean }) => {
  const [ticker, setTicker] = useState('Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule 1 | Notification Date: 01.06.2025 ✦ Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule 2 | Notification Date: 01.10.2025');
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.getHomeConfig().then(config => {
      if (config.tickerText) setTicker(config.tickerText);
    });

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLoginOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="w-full">
      {/* Top Blue Bar */}
      <div className="bg-[#0f172a] text-white text-[10px] py-1 px-4 md:px-6 border-b border-white/5">
        <div className="max-w-full mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img 
              src="https://flagcdn.com/w40/in.png" 
              alt="India Flag" 
              className="mt-[12px] h-[16px] w-auto"
              referrerPolicy="no-referrer"
            />
            <span className="font-bold tracking-tight mt-[12px] text-[11px]">भारत सरकार / GOVERNMENT OF INDIA</span>
            <span className="hidden lg:inline opacity-70 ml-2 mt-[15px] text-[11px]">Department of Post, Ministry of Communication</span>
          </div>
          <div className="flex items-center gap-4 relative group" ref={dropdownRef}>
             <button 
               onClick={() => setIsLoginOpen(!isLoginOpen)}
               className="flex items-center gap-1.5 hover:text-blue-300 transition-colors font-bold text-[11px] text-white py-2 ml-[3px] mt-[8px] h-[26.5px]"
             >
                <LogIn size={14} className="text-blue-300" strokeWidth={2.5} />
                <span className="text-[12px]">Login / Register</span>
                <ChevronDown size={14} className={`text-white/60 transition-transform duration-300 ${isLoginOpen ? 'rotate-180' : ''}`} strokeWidth={2.5} />
             </button>

             {/* Dropdown Menu */}
             <div 
               className={`absolute top-full right-0 mt-0 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 transition-all duration-300 z-[100] ${isLoginOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-2'}`}
             >
                <div className="px-4 py-2 border-b border-gray-50 mb-2">
                   <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Select Login Type</p>
                </div>
                <Link to="/candidate/login" onClick={() => setIsLoginOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-[11px] font-bold text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">
                   <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                      <User size={14} className="text-blue-600" />
                   </div>
                   Candidate Login
                </Link>
                <Link to="/admin/login" onClick={() => setIsLoginOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-[11px] font-bold text-gray-700 hover:bg-red-50 hover:text-red-700 transition-colors">
                   <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center">
                      <Lock size={14} className="text-red-600" />
                   </div>
                   Admin Login
                </Link>
                <Link to="/site-admin/login" onClick={() => setIsLoginOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-[11px] font-bold text-gray-700 hover:bg-slate-50 hover:text-slate-700 transition-colors">
                   <div className="w-6 h-6 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Globe size={14} className="text-slate-600" />
                   </div>
                   Website Admin
                </Link>
             </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white py-4 px-4 md:px-6 shadow-sm relative border-b border-gray-100 md:h-[99.8px] flex items-center">
        <div className="max-w-full mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
          <div className="flex items-center gap-4 lg:gap-10 justify-center md:justify-start">
            <div className="h-16 md:h-20 w-auto flex items-center justify-center bg-gray-50/50 rounded-sm">
              <img 
                src="/ashoka-emblem-transparent.dim_200x220.png"
                alt="Ashoka Stambh"
                className="h-16 md:h-20 w-auto block object-contain" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="h-16 md:h-20 w-auto flex items-center justify-center px-2 bg-gray-50/50 rounded-sm">
              <img 
                src="/india-post-logo (1).jpg"
                alt="India Post" 
                className="h-12 md:h-16 w-auto block object-contain" 
                referrerPolicy="no-referrer" 
              />
            </div>
          </div>

          <div className="text-center flex-1 w-full md:w-auto">
            <h1 
              style={{ fontFamily: 'Georgia' }}
              className="text-2xl md:text-3xl lg:text-[38px] font-bold text-[#D41B2C] md:leading-[32px]"
            >
              Department of Post
            </h1>
            <p 
              style={{ fontFamily: 'Times New Roman' }}
              className="text-[11px] md:text-xs lg:text-sm font-bold text-gray-800 mt-1 uppercase"
            >
              Ministry of Communication, New Delhi - 110001
            </p>
            <p 
              style={{ fontFamily: 'Times New Roman' }}
              className="text-[9px] md:text-[10px] lg:text-[11px] font-bold text-gray-400 mt-0.5 uppercase tracking-wider"
            >
              O/o The Chief Postmaster General, MP Circle, Regional Office Jabalpur
            </p>
          </div>

          <div className="flex items-center gap-4 lg:gap-8 justify-center md:justify-end">
            <div className="h-12 md:h-14 w-auto flex items-center justify-center px-1 bg-gray-50/30 rounded-sm">
              <img 
                src="/swachh-bharat.svg"
                alt="Swachh Bharat" 
                className="h-10 md:h-12 w-auto object-contain" 
                referrerPolicy="no-referrer" 
              />
            </div>
            <div className="h-12 md:h-14 w-auto flex items-center justify-center px-1 bg-gray-50/30 rounded-sm">
              <img 
                src="/digital-india.svg" 
                alt="Digital India" 
                className="h-10 md:h-12 w-auto object-contain" 
                referrerPolicy="no-referrer" 
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Red Navbar */}
      {showNav && (
        <nav className="bg-[#D41B2C] text-white">
          <div className="max-w-full mx-auto px-4 md:px-6">
             <ul className="flex flex-wrap items-center">
                <NavItem to="/" label="Home" active />
                <NavItem to="/notifications" label="Notifications" />
                <NavItem to="/vacant-posts" label="Vacant Posts" />
                <NavItem to="/apply-online" label="Apply Online" />
                <NavItem to="/helpdesk" label="Helpdesk" />
             </ul>
          </div>
        </nav>
      )}

      {/* Marquee Ticker */}
      {showMarquee && (
        <div className="bg-[#D41B2C] border-t border-white/20 text-white py-1 relative overflow-hidden whitespace-nowrap text-[10px]">
          <div className="flex items-center max-w-full mx-auto px-4 md:px-6">
             <span className="bg-[#D41B2C] font-black uppercase text-[9px] px-3 z-20 border-r border-white/20">LATEST</span>
             <div className="inline-block animate-marquee-fast pl-4">
              <span className="mx-6 font-bold uppercase tracking-tight">
                {ticker}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

function NavItem({ to, label, active = false }: { to: string; label: string; active?: boolean }) {
  return (
    <li>
      <Link 
        to={to} 
        className={`block px-4 md:px-6 py-3 font-bold text-xs uppercase tracking-widest transition-all hover:bg-black/10 ${
          active ? 'bg-black/20' : ''
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
