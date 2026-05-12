import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Bell, 
  Calendar, 
  Image as ImageIcon, 
  LogOut, 
  Plus, 
  Trash2, 
  Save,
  Clock,
  Eye,
  FileText,
  LayoutDashboard,
  Home as HomeIcon,
  Users,
  Ticket,
  MapPin,
  Settings,
  ShieldCheck,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { api } from '../../lib/api';
import { OfficialUpdate, HomeConfig } from '../../types';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';
import { GovernmentHeader } from '../../components/GovernmentHeader';

type Tab = 'dashboard' | 'notifications' | 'letters' | 'tenders' | 'recruitment' | 'banners' | 'dates' | 'settings';

export default function SiteAdmin() {
  const navigate = useNavigate();
  const [updates, setUpdates] = useState<OfficialUpdate[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);

  // Form states for management
  const [notifForm, setNotifForm] = useState<Partial<OfficialUpdate>>({
    title: '',
    content: '',
    category: 'officialLetter',
    isNew: true,
    isActive: true,
    date: format(new Date(), 'dd.MM.yyyy')
  });
  
  const [config, setConfig] = useState<HomeConfig>({
    tickerText: '',
    portalTitle: '',
    portalSubtitle: '',
    registrationStartDate: '',
    registrationEndDate: '',
    applicationStartDate: '',
    applicationEndDate: '',
    correctionStartDate: '',
    correctionEndDate: ''
  });

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [notifs, cnf] = await Promise.all([
      api.getNotifications(),
      api.getHomeConfig()
    ]);
    setUpdates(notifs);
    setConfig(cnf);
    setLoading(false);
  };

  useEffect(() => {
    const userTier = localStorage.getItem('userTier');
    if (userTier !== 'site-admin') {
      navigate('/site-admin/login');
      return;
    }
    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleSaveNotification = async () => {
    if (!notifForm.title) return alert("Title is required");
    setLoading(true);
    await api.createNotification(notifForm);
    setNotifForm({
      title: '',
      content: '',
      category: 'officialLetter',
      isNew: true,
      isActive: true,
      date: format(new Date(), 'dd.MM.yyyy')
    });
    await fetchData();
  };

  const handleDeleteNotification = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    setLoading(true);
    await api.deleteNotification(id);
    await fetchData();
  };

  const handleSaveConfig = async () => {
    setLoading(true);
    await api.updateHomeConfig(config);
    setLoading(false);
    alert("Home settings updated successfully!");
  };

  const renderManagementContent = () => {
    switch (activeTab) {
      case 'notifications':
      case 'letters':
      case 'tenders':
      case 'recruitment':
        const currentCategory = activeTab === 'notifications' ? undefined : (activeTab === 'letters' ? 'officialLetter' : (activeTab === 'tenders' ? 'tender' : 'recruitment'));
        const filtered = currentCategory ? updates.filter(u => u.category === currentCategory) : updates;
        
        return (
          <div className="space-y-8">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-200">
               <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-6">Create New Notification Entry</h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Title</label>
                     <input 
                       className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-bold focus:border-blue-500 outline-none transition-all"
                       placeholder="Enter notification title..."
                       value={notifForm.title}
                       onChange={e => setNotifForm({...notifForm, title: e.target.value})}
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Category</label>
                     <select 
                       className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-bold focus:border-blue-500 outline-none transition-all"
                       value={notifForm.category}
                       onChange={e => setNotifForm({...notifForm, category: e.target.value as any})}
                     >
                        <option value="officialLetter">Official Letter / News</option>
                        <option value="tender">Tender Notification</option>
                        <option value="recruitment">Recruitment Notice</option>
                        <option value="general">General Notification</option>
                     </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Content / Description</label>
                     <textarea 
                       className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-bold focus:border-blue-500 outline-none transition-all min-h-[100px]"
                       placeholder="Enter brief content description..."
                       value={notifForm.content}
                       onChange={e => setNotifForm({...notifForm, content: e.target.value})}
                     />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Date Display (DD.MM.YYYY)</label>
                     <input 
                       className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs font-bold focus:border-blue-500 outline-none transition-all"
                       value={notifForm.date}
                       onChange={e => setNotifForm({...notifForm, date: e.target.value})}
                     />
                  </div>
                  <div className="flex items-center gap-6 mt-6">
                     <label className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" checked={notifForm.isNew} onChange={e => setNotifForm({...notifForm, isNew: e.target.checked})} className="hidden" />
                        <div className={`w-10 h-6 rounded-full transition-all relative ${notifForm.isNew ? 'bg-blue-600' : 'bg-gray-200'}`}>
                           <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifForm.isNew ? 'left-5' : 'left-1'}`} />
                        </div>
                        <span className="text-[10px] font-black text-gray-500 uppercase">Show "NEW" Badge</span>
                     </label>
                  </div>
               </div>
               <button 
                 onClick={handleSaveNotification}
                 disabled={loading}
                 className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-blue-900/20 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-2 justify-center w-full md:w-auto"
               >
                  <Plus size={16} /> Add Notification
               </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
               <table className="w-full text-left">
                  <thead className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-100">
                     <tr>
                        <th className="px-6 py-4">Title & Description</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                     {filtered.map(u => (
                        <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                           <td className="px-6 py-4 max-w-xs">
                              <p className="text-xs font-black text-gray-800 uppercase tracking-tighter truncate">{u.title}</p>
                              <p className="text-[10px] text-gray-400 font-bold truncate mt-1">{u.content}</p>
                           </td>
                           <td className="px-6 py-4">
                              <span className="text-[9px] font-black uppercase bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md border border-blue-100">
                                 {u.category}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-[10px] font-black text-gray-500">{u.date}</td>
                           <td className="px-6 py-4">
                              {u.isNew && <span className="bg-[#D41B2C] text-white text-[8px] font-black px-1.5 py-0.5 rounded italic">NEW</span>}
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button 
                                onClick={() => handleDeleteNotification(u.id)}
                                className="p-2 text-gray-300 hover:text-red-600 transition-colors"
                              >
                                 <Trash2 size={16} />
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          </div>
        );
      case 'dates':
        return (
          <div className="space-y-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ConfigField label="Registration Start Date" value={config.registrationStartDate} onChange={v => setConfig({...config, registrationStartDate: v})} />
                <ConfigField label="Registration End Date" value={config.registrationEndDate} onChange={v => setConfig({...config, registrationEndDate: v})} />
                <ConfigField label="Application Start Date" value={config.applicationStartDate} onChange={v => setConfig({...config, applicationStartDate: v})} />
                <ConfigField label="Application End Date" value={config.applicationEndDate} onChange={v => setConfig({...config, applicationEndDate: v})} />
                <ConfigField label="Correction Window Start" value={config.correctionStartDate} onChange={v => setConfig({...config, correctionStartDate: v})} />
                <ConfigField label="Correction Window End" value={config.correctionEndDate} onChange={v => setConfig({...config, correctionEndDate: v})} />
             </div>
             <button 
               onClick={handleSaveConfig}
               disabled={loading}
               className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-blue-900/20 hover:-translate-y-1 hover:shadow-2xl transition-all"
             >
                Save Important Dates
             </button>
          </div>
        );
      case 'banners':
        return (
          <div className="space-y-10">
             <div className="space-y-4">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest ml-1">Home Page Marquee Ticker Text</label>
                <textarea 
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-3xl p-6 text-sm font-bold focus:border-blue-500 focus:bg-white outline-none transition-all min-h-[150px] shadow-inner"
                  value={config.tickerText}
                  onChange={e => setConfig({...config, tickerText: e.target.value})}
                  placeholder="Enter the scrolling text for home page..."
                />
                <p className="text-[10px] font-bold text-gray-400 italic">This text will scroll horizontally at the top of the home page under the main header.</p>
             </div>
             <button 
               onClick={handleSaveConfig}
               disabled={loading}
               className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-blue-900/20 hover:-translate-y-1 hover:shadow-2xl transition-all"
             >
                Update Ticker Text
             </button>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-10">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ConfigField label="Main Portal Title" value={config.portalTitle} onChange={v => setConfig({...config, portalTitle: v})} />
                <div className="md:col-span-2">
                   <ConfigField label="Portal Subtitle / Schedule Text" value={config.portalSubtitle} onChange={v => setConfig({...config, portalSubtitle: v})} />
                </div>
             </div>
             <button 
               onClick={handleSaveConfig}
               disabled={loading}
               className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-blue-900/20 hover:-translate-y-1 hover:shadow-2xl transition-all"
             >
                Update Portal Branding
             </button>
          </div>
        );
      default:
        return (
          <div className="flex-1 flex flex-col items-center justify-center p-20 text-center space-y-8 bg-gray-50/50 rounded-[2rem] border-2 border-dashed border-gray-200">
            <div className="w-24 h-24 bg-white border border-gray-100 rounded-[2rem] flex items-center justify-center text-gray-200 shadow-sm">
               <Settings size={48} className="animate-spin-slow" strokeWidth={1} />
            </div>
            <div className="space-y-2">
               <p className="text-gray-950 font-black uppercase text-sm tracking-widest">Interface Coming Soon</p>
               <p className="text-gray-400 font-medium text-xs max-w-xs mx-auto leading-relaxed">The management module for "{activeTab.toUpperCase()}" is currently being optimized for high-performance content delivery.</p>
            </div>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="text-[#D41B2C] font-black uppercase text-[10px] tracking-widest hover:underline"
            >
               Return to Dashboard
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans selection:bg-[#D41B2C] selection:text-white flex flex-col">
      {/* 1. Standard Govt Header */}
      <header className="z-50">
        <GovernmentHeader showNav={false} showMarquee={false} />
      </header>

      {/* 2. Site Admin Badge Sub-header (Dark Blue) */}
      <div className="bg-[#1e3a8a] text-white py-2.5 px-6 flex justify-between items-center text-[10px] sm:text-[11px] font-bold leading-tight z-40">
        <div className="flex items-center gap-4">
           <span className="bg-[#1a365d] px-3 py-1 rounded border border-white/20 uppercase tracking-widest text-[9px]">SITE ADMIN</span>
           <span className="hidden md:inline opacity-80 uppercase tracking-tighter">Website Content Management System — Secure Admin Area | Manage Notifications, Banners & Dates | Regional Office Jabalpur</span>
        </div>
        <div className="hidden lg:flex items-center gap-2 bg-black/20 px-3 py-1 rounded border border-white/10">
           <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
           <span className="uppercase tracking-widest text-[9px]">WEBSITE ADMIN PANEL</span>
        </div>
      </div>

      {/* 3. Navigation Bar (Darker Blue) */}
      <div className="bg-[#0f172a] text-white py-3 px-6 flex justify-between items-center shadow-lg z-30">
        <div className="flex items-center gap-6">
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
           >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
           </button>
           <div className="flex items-center gap-2 opacity-90 text-[10px] md:text-[11px] font-black uppercase tracking-tighter">
              <MapPin size={16} className="text-blue-400" strokeWidth={2.5} />
              <span>GDS PORTAL — WEBSITE CONTENT CONTROL PANEL</span>
           </div>
           <Link to="/" className="hidden sm:flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-md border border-white/10 transition-all text-[10px] font-bold uppercase tracking-widest active:scale-95">
              <HomeIcon size={14} /> Home Page
           </Link>
        </div>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 border-2 border-blue-400/30 rounded-full flex items-center justify-center font-bold text-xs shadow-inner uppercase">s</div>
              <span className="text-[11px] font-bold text-gray-300 tracking-tight">siteadmin11</span>
           </div>
           <button 
             onClick={handleLogout} 
             className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors text-[10px] font-black uppercase border-l border-white/10 pl-8"
           >
              <LogOut size={16} strokeWidth={2.5} /> Logout
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden relative">
         {/* 4. Sidebar */}
         <aside 
           className={`bg-white border-r border-gray-200 shrink-0 transition-all duration-300 ease-in-out z-20 flex flex-col ${
             isSidebarOpen ? 'w-64 translate-x-0' : 'w-0 -translate-x-full lg:w-0'
           } absolute lg:relative h-full lg:h-auto overflow-y-auto`}
         >
            <div className="p-6 border-b border-gray-100 flex items-center gap-3 min-w-[256px]">
               <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
               <div>
                  <h3 className="text-[11px] font-black text-blue-900 uppercase tracking-widest leading-none">WEBSITE ADMIN PANEL</h3>
                  <p className="text-[9px] font-bold text-gray-400 uppercase mt-1">Content Control System</p>
               </div>
            </div>
            
            <nav className="flex-1 px-3 py-4 space-y-1 min-w-[256px]">
               <SidebarLink active={activeTab === 'dashboard'} label="Home Page" icon={HomeIcon} onClick={() => setActiveTab('dashboard')} />
               <SidebarLink active={activeTab === 'dashboard'} label="Dashboard" icon={LayoutDashboard} onClick={() => setActiveTab('dashboard')} />
               <SidebarLink active={activeTab === 'notifications'} label="Notifications" icon={Bell} onClick={() => setActiveTab('notifications')} />
               <SidebarLink active={activeTab === 'letters'} label="Official Letters" icon={FileText} onClick={() => setActiveTab('letters')} />
               <SidebarLink active={activeTab === 'tenders'} label="Tenders" icon={Ticket} onClick={() => setActiveTab('tenders')} />
               <SidebarLink active={activeTab === 'recruitment'} label="Recruitment" icon={Users} onClick={() => setActiveTab('recruitment')} />
               <SidebarLink active={activeTab === 'banners'} label="Banners / Ticker" icon={ImageIcon} onClick={() => setActiveTab('banners')} />
               <SidebarLink active={activeTab === 'dates'} label="Important Dates" icon={Calendar} onClick={() => setActiveTab('dates')} />
               <SidebarLink active={activeTab === 'settings'} label="Candidate Settings" icon={Settings} onClick={() => setActiveTab('settings')} />
            </nav>
         </aside>

         {/* Overlay for mobile sidebar */}
         {isSidebarOpen && (
           <div 
             className="lg:hidden fixed inset-0 bg-black/50 z-10" 
             onClick={() => setIsSidebarOpen(false)}
           />
         )}

         {/* 5. Main Content Area */}
         <main className="flex-1 overflow-y-auto bg-[#f8fafc] p-4 lg:p-10">
            <AnimatePresence mode="wait">
               {activeTab === 'dashboard' && (
                  <motion.div
                    key="dashboard"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="space-y-10 max-w-[1400px] mx-auto"
                  >
                     {/* Dashboard Header */}
                     <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
                        <div className="flex items-center gap-5">
                           <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 shadow-sm">
                              <LayoutDashboard size={28} strokeWidth={2.5} />
                           </div>
                           <div>
                              <h2 className="text-2xl lg:text-3xl font-black text-gray-900 tracking-tighter leading-none uppercase">Website Content Control Panel</h2>
                              <p className="text-[11px] lg:text-xs font-bold text-gray-400 mt-2 uppercase tracking-wide">Manage notifications, letters, banners, and important dates</p>
                           </div>
                        </div>

                        {/* Live Clock Card */}
                        <div className="bg-white border border-gray-200 rounded-2xl px-8 py-5 shadow-sm text-center xl:text-right min-w-[260px] border-l-4 border-l-blue-600">
                           <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{format(currentTime, 'EEEE, d MMMM yyyy')}</p>
                           <p className="text-3xl font-mono font-black text-blue-950 tracking-tighter tabular-nums">
                              {format(currentTime, 'HH:mm:ss')} <span className="text-sm opacity-50 uppercase font-sans font-bold">{format(currentTime, 'a')}</span>
                           </p>
                        </div>
                     </div>

                     {/* Welcome Banner */}
                     <div className="bg-[#2563eb] text-white p-10 rounded-[2rem] shadow-2xl relative overflow-hidden flex items-center gap-8 group">
                        <div className="absolute top-0 right-0 p-12 opacity-10 -mr-10 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6">
                           <ShieldCheck size={160} />
                        </div>
                        <div className="w-16 h-16 bg-white/15 backdrop-blur-xl rounded-full flex items-center justify-center shrink-0 border border-white/20 shadow-xl">
                           <Bell className="text-white animate-bounce-slow" size={30} strokeWidth={2.5} />
                        </div>
                        <div className="z-10">
                           <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Welcome to Website Admin Panel</h3>
                           <p className="text-white/80 text-base font-medium max-w-2xl">Control all content displayed on the GDS Recruitment Portal public website from a single centralized interface.</p>
                        </div>
                     </div>

                     {/* Stats Grid */}
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <StatsCard label="TOTAL NOTIFICATIONS" value={updates.length} icon={Bell} color="blue" />
                        <StatsCard label="OFFICIAL LETTERS" value={updates.filter(u => u.category === 'officialLetter').length} icon={FileText} color="red" />
                        <StatsCard label="TENDERS" value={updates.filter(u => u.category === 'tender').length} icon={Ticket} color="orange" />
                        <StatsCard label="RECRUITMENT" value={updates.filter(u => u.category === 'recruitment').length} icon={Users} color="green" />
                     </div>

                     {/* Quick Actions */}
                     <div className="bg-white border border-gray-200 rounded-[2.5rem] p-10 shadow-sm">
                        <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[0.2em] mb-10 border-b border-gray-50 pb-6 ml-2 flex items-center gap-3">
                           <div className="w-2 h-2 bg-blue-600 rounded-full" />
                           Quick Actions
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                           <ActionCard label="Notifications" desc="All categories — add, edit, delete" icon={Bell} color="blue" onClick={() => setActiveTab('notifications')} />
                           <ActionCard label="Official Letters" desc="Government orders and circulars" icon={FileText} color="red" onClick={() => setActiveTab('letters')} />
                           <ActionCard label="Tenders" desc="Procurement and tender notices" icon={Ticket} color="orange" onClick={() => setActiveTab('tenders')} />
                           <ActionCard label="Recruitment" desc="GDS schedule and drive notices" icon={Users} color="green" onClick={() => setActiveTab('recruitment')} />
                           <ActionCard label="Banners / Ticker" desc="Red marquee text on home page" icon={ImageIcon} color="purple" onClick={() => setActiveTab('banners')} />
                           <ActionCard label="Important Dates" desc="Schedule dates visible on home page" icon={Calendar} color="indigo" onClick={() => setActiveTab('dates')} />
                           <ActionCard label="Candidate Panel Settings" desc="Dates, notifications & card images" icon={Settings} color="slate" onClick={() => setActiveTab('settings')} />
                        </div>
                     </div>

                     {/* Bottom Panels */}
                     <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                        <div className="bg-white border border-gray-200 rounded-[2rem] p-10 shadow-sm hover:shadow-md transition-shadow">
                           <div className="flex items-center gap-4 mb-8">
                              <div className="w-2 h-5 bg-blue-600 rounded-full" />
                              <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Panel Information</h3>
                           </div>
                           <div className="space-y-5">
                              <InfoRow label="Panel Type" value="Website Content Admin" />
                              <InfoRow label="Access Level" value="Content Editor" />
                              <InfoRow label="Route Prefix" value="/site-admin" />
                              <InfoRow label="Session Duration" value="8 hours" />
                           </div>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-[2rem] p-10 shadow-sm hover:shadow-md transition-shadow">
                           <div className="flex items-center gap-4 mb-8">
                              <div className="w-2 h-5 bg-green-500 rounded-full" />
                              <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">What You Can Control</h3>
                           </div>
                           <ul className="space-y-4">
                              <ControlItem label="Home page notification updates (Official Letters, Tenders, Recruitment)" />
                              <ControlItem label="Red marquee ticker messages" />
                              <ControlItem label="Important GDS schedule dates" />
                              <ControlItem label="PDF attachments for orders and letters" />
                              <ControlItem label='"New" badge visibility per notification' />
                              <ControlItem label="Candidate dashboard — application dates & status" />
                              <ControlItem label="Candidate Quick Access card background images" />
                           </ul>
                        </div>
                     </div>

                  </motion.div>
               )}
               
               {activeTab !== 'dashboard' && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-[1400px] mx-auto bg-white border border-gray-200 rounded-[2.5rem] p-10 shadow-xl min-h-[600px] flex flex-col"
                  >
                     <div className="flex items-center justify-between mb-10">
                        <div className="flex items-center gap-6">
                           <button 
                             onClick={() => setActiveTab('dashboard')} 
                             className="w-12 h-12 flex items-center justify-center bg-gray-50 hover:bg-gray-100 rounded-2xl transition-all border border-gray-100 text-gray-400 hover:text-gray-900 active:scale-90"
                           >
                              <ChevronRight className="rotate-180" size={24} strokeWidth={2.5} />
                           </button>
                           <div>
                              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none">Manage {activeTab.replace('-', ' ')}</h2>
                              <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">Global Site Administration / {activeTab}</p>
                           </div>
                        </div>
                     </div>

                     <div className="flex-1">
                        {renderManagementContent()}
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
         </main>
      </div>
    </div>
  );
}

function SidebarLink({ active, label, icon: Icon, onClick }: any) {
   return (
      <button 
        onClick={onClick}
        className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-xl text-[11px] font-bold transition-all group ${
          active 
            ? 'bg-blue-50 text-blue-700 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)] border border-blue-100' 
            : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
        }`}
      >
         <div className={`p-1.5 rounded-lg transition-colors ${active ? 'bg-blue-600 text-white' : 'text-gray-400 group-hover:text-gray-600'}`}>
            <Icon size={16} strokeWidth={2.5} />
         </div>
         <span className="uppercase tracking-tight">{label}</span>
         {active && <ChevronRight size={14} className="ml-auto opacity-40" />}
      </button>
   );
}

function StatsCard({ label, value, icon: Icon, color }: any) {
   const variants: any = {
      blue: 'text-blue-600 bg-blue-50/50 border-blue-100',
      red: 'text-red-600 bg-red-50/50 border-red-100',
      orange: 'text-orange-600 bg-orange-50/50 border-orange-100',
      green: 'text-green-600 bg-green-50/50 border-green-100',
   };

   return (
      <div className="bg-white border border-gray-200 p-8 rounded-[2rem] shadow-sm flex items-center justify-between group hover:shadow-xl hover:border-blue-200 transition-all duration-500">
         <div className="space-y-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
            <p className={`text-4xl font-black tabular-nums tracking-tighter ${variants[color].split(' ')[0]}`}>{value}</p>
         </div>
         <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${variants[color]}`}>
            <Icon size={28} strokeWidth={2.5} />
         </div>
      </div>
   );
}

function ActionCard({ label, desc, icon: Icon, color, onClick }: any) {
   const colors: any = {
      blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600',
      red: 'bg-red-50 text-red-600 group-hover:bg-red-600',
      orange: 'bg-orange-50 text-orange-600 group-hover:bg-orange-600',
      green: 'bg-green-50 text-green-600 group-hover:bg-green-600',
      purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600',
      indigo: 'bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600',
      slate: 'bg-slate-50 text-slate-600 group-hover:bg-slate-600',
   };

   return (
      <button 
        onClick={onClick}
        className="text-left bg-[#fcfcfc] border border-gray-100 p-7 rounded-2xl shadow-sm flex items-start gap-6 hover:border-blue-400 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all duration-300 group"
      >
         <div className={`mt-0.5 p-3.5 rounded-[1.25rem] transition-all duration-300 group-hover:text-white group-hover:rotate-12 ${colors[color]}`}>
            <Icon size={24} strokeWidth={2.5} />
         </div>
         <div className="space-y-1.5">
            <h4 className="text-base font-black text-gray-900 uppercase tracking-tight group-hover:text-blue-600 transition-colors leading-none">{label}</h4>
            <p className="text-xs text-gray-400 font-medium leading-relaxed">{desc}</p>
         </div>
         <div className="ml-auto flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-300 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1">
            <ChevronRight size={16} strokeWidth={3} />
         </div>
      </button>
   );
}

function InfoRow({ label, value }: any) {
   return (
      <div className="flex justify-between items-center py-4 border-b border-gray-50 last:border-0 group">
         <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest transition-colors group-hover:text-gray-600">{label}</span>
         <span className="text-xs font-black text-gray-800 uppercase tracking-tight">{value}</span>
      </div>
   );
}

function ControlItem({ label }: any) {
   return (
      <li className="flex items-start gap-4 text-xs text-gray-500 font-black group">
         <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 shrink-0 shadow-lg shadow-green-500/20 group-hover:scale-150 transition-transform" />
         <span className="leading-relaxed group-hover:text-gray-900 transition-colors uppercase tracking-tight">{label}</span>
      </li>
   );
}

function ConfigField({ label, value, onChange, placeholder = "" }: { label: string, value: string, onChange: (v: string) => void, placeholder?: string }) {
   return (
      <div className="space-y-2">
         <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">{label}</label>
         <input 
            className="w-full bg-white border border-gray-100 px-6 py-4 rounded-xl text-sm font-bold text-gray-800 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all shadow-sm"
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder}
         />
      </div>
   );
}
