import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/MainLayout';
import { 
  Bell, Globe, Calendar, Clock, Info, Phone, Mail, AlertTriangle, FileCheck 
} from 'lucide-react';
import { api } from '../lib/api';
import { OfficialUpdate, HomeConfig } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'officialLetter' | 'tender' | 'recruitment'>('officialLetter');
  const [updates, setUpdates] = useState<OfficialUpdate[]>([]);
  const [config, setConfig] = useState<HomeConfig>({
    tickerText: '',
    portalTitle: 'Gramin Dak Sevak (GDS) Online Engagement Special Drive',
    portalSubtitle: 'ग्रामीण डाक सेवक (GDS) ऑनलाइन सहभागिता विशेष अभियान – अनुसूची-I | दिनांक 01.06.2025 | अनुसूची-II दिनांक 05.08.2025 | अनुसूची-III दिनांक 12.11.2025',
    registrationStartDate: '15.06.2025',
    registrationEndDate: '28.06.2025 17:00 HRS',
    applicationStartDate: '17.06.2025',
    applicationEndDate: '05.07.2025 17:00 HRS',
    correctionStartDate: '22.08.2025',
    correctionEndDate: '23.08.2025 17:00 HRS'
  });

  useEffect(() => {
    Promise.all([
      api.getNotifications(),
      api.getHomeConfig()
    ]).then(([notifs, cnf]) => {
      setUpdates(notifs);
      if (cnf && cnf.portalTitle) {
        setConfig(cnf);
      }
    });
  }, []);

  const filteredUpdates = updates.filter(u => u.category === activeTab);
  const latestNotifs = updates.filter(u => u.category === 'recruitment' || u.category === 'general').slice(0, 5);

  return (
    <MainLayout>
       <div className="space-y-5">
          {/* New Notification Alert */}
          <motion.div 
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-[#F97316] text-white p-2.5 shadow-sm flex items-center justify-center gap-3 rounded-sm"
          >
             <Bell size={16} className="fill-white" />
             <span className="font-extrabold text-[12px] uppercase tracking-[0.2em]">NEW NOTIFICATION</span>
             <Bell size={16} className="fill-white" />
          </motion.div>

          {/* Title Section */}
          <div className="space-y-1">
             <h2 className="text-lg md:text-xl font-bold text-gray-900 leading-tight">{config.portalTitle}</h2>
             <p className="text-gray-500 text-[10px] md:text-[11px] leading-relaxed">{config.portalSubtitle}</p>
          </div>

          {/* Important Dates */}
          <section>
             <div className="flex items-center gap-2 mb-3">
                <Calendar className="text-[#D41B2C]" size={20} strokeWidth={2.5} />
                <h3 className="text-[11px] font-bold text-gray-800 uppercase tracking-wider">IMPORTANT DATES / <span className="font-serif">महत्वपूर्ण तिथियां</span></h3>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DateCard title="USER REGISTRATION" startDate={config.registrationStartDate} endDate={config.registrationEndDate} />
                <DateCard title="APPLICATION SUBMISSION" startDate={config.applicationStartDate} endDate={config.applicationEndDate} />
                <DateCard title="EDIT / CORRECTION WINDOW" startDate={config.correctionStartDate} endDate={config.correctionEndDate} />
             </div>
          </section>

          {/* Latest Notifications Section */}
          <section>
             <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                   <AlertTriangle className="text-[#D41B2C]" size={20} strokeWidth={2.5} />
                   <h3 className="text-[11px] font-bold text-gray-800 uppercase tracking-widest">LATEST NOTIFICATIONS</h3>
                </div>
                <Link to="/notifications" className="text-[#D41B2C] text-[10px] font-bold hover:underline">View All &rarr;</Link>
             </div>
             
             <div className="border border-gray-200 bg-white shadow-sm">
                <div className="bg-[#D41B2C] text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-wider">
                   GDS ONLINE ENGAGEMENT
                </div>
                <div className="p-3 space-y-2">
                   {latestNotifs.length > 0 ? (
                      latestNotifs.map(notif => (
                         <NotificationItem 
                           key={notif.id}
                           date={notif.date} 
                           title={notif.title}
                           desc={notif.content}
                           isNew={notif.isNew} 
                         />
                      ))
                   ) : (
                      <>
                         <NotificationItem date="12.11.2025" title="Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule 3" isNew />
                         <NotificationItem date="05.08.2025" title="Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule 2" isNew />
                         <NotificationItem date="01.06.2025" title="Gramin Dak Sevak (GDS) Online Engagement Special Drive Schedule 1" isNew />
                      </>
                   )}
                </div>
             </div>
          </section>

          {/* Updates Section (Tabbed) */}
          <section>
             <div className="flex items-center gap-2 mb-3">
                <Bell className="text-[#D41B2C]" size={20} strokeWidth={2.5} />
                <h3 className="text-[11px] font-bold text-gray-800 uppercase tracking-widest">UPDATES / <span className="font-serif">अद्यतन</span></h3>
             </div>
             <div className="bg-white border border-gray-200 overflow-hidden shadow-sm">
                <div className="flex border-b border-gray-100 bg-gray-50/30">
                   <MiniTab active={activeTab === 'officialLetter'} onClick={() => setActiveTab('officialLetter')} label="Letters" />
                   <MiniTab active={activeTab === 'tender'} onClick={() => setActiveTab('tender')} label="Tenders" />
                   <MiniTab active={activeTab === 'recruitment'} onClick={() => setActiveTab('recruitment')} label="Recruitment" />
                </div>
                <div className="divide-y divide-gray-100">
                   {filteredUpdates.length > 0 ? filteredUpdates.map(update => (
                      <div key={update.id} className="p-2 flex items-start gap-3 hover:bg-gray-50 transition-colors">
                         <div className="w-8 shrink-0 text-center">
                            <div className="bg-[#D41B2C] text-white text-[9px] font-bold leading-none pt-1 pb-0.5">{update.date.split('.')[0]}</div>
                            <div className="bg-[#9B1320] text-white text-[6px] font-bold uppercase py-0.5">
                               {update.date.split('.')[1] === '01' ? 'JAN' : 
                                update.date.split('.')[1] === '02' ? 'FEB' : 
                                update.date.split('.')[1] === '03' ? 'MAR' :
                                update.date.split('.')[1] === '04' ? 'APR' :
                                update.date.split('.')[1] === '05' ? 'MAY' :
                                update.date.split('.')[1] === '06' ? 'JUN' :
                                update.date.split('.')[1] === '07' ? 'JUL' :
                                update.date.split('.')[1] === '08' ? 'AUG' :
                                update.date.split('.')[1] === '09' ? 'SEP' :
                                update.date.split('.')[1] === '10' ? 'OCT' :
                                update.date.split('.')[1] === '11' ? 'NOV' : 'DEC'}<br/>
                               {update.date.split('.')[2] || '2025'}
                            </div>
                         </div>
                         <div>
                            <h4 className="text-[10px] font-black text-gray-800 leading-tight uppercase tracking-tight">{update.title}</h4>
                            <p className="text-[9px] text-gray-500 mt-0.5 line-clamp-1 uppercase font-semibold">{update.content}</p>
                         </div>
                      </div>
                   )) : (
                      <div className="p-8 text-center text-gray-400 text-xs font-medium uppercase tracking-widest italic">
                         No updates found in this category
                      </div>
                   )}
                </div>
             </div>
          </section>

          {/* Quick Links Section */}
          <section>
             <div className="flex items-center gap-2 mb-3 text-[#D41B2C]">
                <Globe size={20} strokeWidth={2.5} />
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-gray-800">QUICK LINKS</h3>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <QuickLinkItem label="Registration" subLabel="Registration Closed" to="/candidate/login" />
                <QuickLinkItem label="Apply Online" subLabel="Submit Application" to="/apply-online" />
                <QuickLinkItem label="Fee Payment" subLabel="Pay Application Fee" to="/fee-payment" />
                <QuickLinkItem label="App Status" subLabel="Track Application" to="/status" />
             </div>
          </section>
       </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee-fast {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee-fast {
          animation: marquee-fast 20s linear infinite;
        }
      ` }} />
    </MainLayout>
  );
}

function DateCard({ title, startDate, endDate }: any) {
   return (
      <div className="bg-white border border-gray-200 shadow-sm flex flex-col group overflow-hidden">
         <div className="bg-[#D41B2C] text-white text-center py-2 px-3">
            <h4 className="text-[10px] font-bold uppercase tracking-wider">{title}</h4>
         </div>
         <div className="p-2.5 flex-1 space-y-2">
            <div className="flex justify-between items-center text-[9px]">
               <span className="text-gray-400 font-bold uppercase tracking-tighter">Start Date:</span>
               <span className="text-gray-900 font-extrabold">{startDate}</span>
            </div>
            <div className="flex justify-between items-center text-[9px]">
               <span className="text-gray-400 font-bold uppercase tracking-tighter">End Date:</span>
               <span className="text-gray-900 font-extrabold">{endDate}</span>
            </div>
         </div>
      </div>
   );
}

function NotificationItem({ date, title, desc, tag, isNew }: any) {
   return (
      <motion.div 
        whileHover={{ x: 2 }}
        className="flex items-start gap-2 group cursor-pointer hover:bg-gray-50/80 p-1.5 transition-colors border-b border-gray-50 last:border-0"
      >
         <div className="mt-1 shrink-0">
            <div className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-[#D41B2C]" />
         </div>
         <div className="flex-1">
            <div className="flex items-center gap-1.5 mb-0.5">
               {isNew && <span className="bg-[#D41B2C] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-sm shadow-sm italic uppercase tracking-tighter">NEW</span>}
               {tag && <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-sm shadow-sm uppercase tracking-tighter ${tag === 'URGENT' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'}`}>{tag}</span>}
               <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">Notification Date: {date}</span>
            </div>
            <h4 className="text-[11px] font-black text-gray-800 group-hover:text-[#D41B2C] leading-snug uppercase tracking-tight">{title}</h4>
            {desc && <p className="text-[10px] text-gray-500 mt-1 leading-relaxed font-semibold uppercase tracking-tight">{desc}</p>}
         </div>
      </motion.div>
   );
}

function MiniTab({ active, onClick, label }: any) {
   return (
      <button 
         onClick={onClick}
         className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-tighter transition-all ${
            active ? 'bg-white text-[#D41B2C] border-b-2 border-[#D41B2C]' : 'text-gray-400 hover:text-gray-600'
         }`}
      >
         {label}
      </button>
   );
}

function QuickLinkItem({ label, subLabel, to }: any) {
   return (
      <Link to={to || '#'} className="bg-white border border-gray-100 p-2.5 text-center hover:border-[#D41B2C] transition-all shadow-sm">
         <h4 className="text-[10px] font-bold text-gray-800 uppercase tracking-tighter">{label}</h4>
         <p className="text-[8px] text-gray-400 font-medium uppercase mt-0.5">{subLabel}</p>
      </Link>
   );
}
