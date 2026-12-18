import React, { useState, useEffect } from 'react';
import { 
  Home as HomeIcon, Bell, Users, FileText, HelpCircle, FileCheck, ChevronRight, ChevronDown, Info, Globe
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { api } from '../lib/api';

const MP_DIVISIONS = [
  "Bhopal", "Vidisha", "Sagar", "Sehore", "Guna", "Narmadapuram", 
  "Indore - City & Mofussil", "Ratlam", "Ujjain", "Dhar", "Khandwa", 
  "Mandsaur", "Jabalpur", "Chhatarpur", "Damoh", "Katni", "Narsinghpur", 
  "Rewa", "Gwalior", "Bhind", "Shivpuri", "Datia", "Balaghat", 
  "Shahdol", "RMS MP", "RMS Jabalpur", "RMS Indore", "Mandla", 
  "Chhindwara", "Sidhi"
];

export function Sidebar() {
  const location = useLocation();
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    api.getResults().then(resData => {
      setResults(resData || []);
    });
  }, []);

  return (
    <aside className="w-full lg:w-[280px] shrink-0">
      <motion.div 
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="bg-white shadow-sm border border-gray-200 rounded-sm"
      >
        <div className="bg-[#D41B2C] text-white py-2 px-4">
          <h3 className="text-[12px] font-bold uppercase tracking-wider">MENU</h3>
        </div>
        <nav className="text-[11px] font-bold text-gray-700">
          <SidebarItem to="/" label="Home" icon={HomeIcon} active={location.pathname === '/'} />
          <SidebarItem to="/notifications" label="Notification" icon={Bell} expandable active={location.pathname.startsWith('/notifications')}>
            <SidebarSubItem to="/notifications/english" label="Notification-English" />
            <SidebarSubItem to="/notifications/hindi" label="Notification-Hindi" />
            <SidebarSubItem to="/notifications/circlewise" label="Circlewise Posts Notified" />
          </SidebarItem>
          <SidebarItem to="/results" label="SHORTLISTED CANDIDATES SPECIAL DRIVE 2025-26" icon={FileCheck} expandable active={location.pathname.startsWith('/results')}>
            <SidebarSubItem label="Madhya Pradesh" expandable defaultOpen>
              {MP_DIVISIONS.map(div => {
                const res = results.find(r => r.division === div);
                return (
                  <SidebarDivisionItem 
                    key={div} 
                    label={div} 
                    hasResult={!!res}
                    pdfUrl={res?.pdfUrl}
                    supplementaryPdfUrl={res?.supplementaryPdfUrl}
                    to={`/results?circle=MadhyaPradesh&division=${encodeURIComponent(div)}`}
                  />
                );
              })}
            </SidebarSubItem>
          </SidebarItem>
          <SidebarItem to="/vacant-posts" label="Vacant Posts" icon={Users} active={location.pathname === '/vacant-posts'} />
          <SidebarItem to="/annexures" label="Annexures" icon={FileText} active={location.pathname === '/annexures'} />
          <SidebarItem to="/helpdesk" label="Helpdesk" icon={HelpCircle} active={location.pathname === '/helpdesk'} />
          <SidebarItem to="/site-admin/login" label="Website Admin" icon={Globe} active={location.pathname === '/site-admin/login'} />
        </nav>
        <div className="p-5 bg-gray-50/50 text-[10px] text-gray-400 font-medium text-center border-t border-gray-100 italic">
           For help, visit <Link to="/helpdesk" className="text-[#D41B2C] font-bold hover:underline">Helpdesk</Link>
        </div>
      </motion.div>
    </aside>
  );
}

function SidebarItem({ to, label, icon: Icon, active, expandable, children }: any) {
  const [isOpen, setIsOpen] = useState(active);

  return (
     <div className="border-b border-gray-100 last:border-0">
        <div className="relative overflow-hidden">
           <Link 
             to={expandable ? '#' : to} 
             onClick={() => expandable && setIsOpen(!isOpen)}
             className={`flex items-center justify-between px-4 py-3 border-l-[3px] group relative z-10 ${
               active 
                 ? 'bg-red-50/50 text-[#D41B2C] border-l-[#D41B2C]' 
                 : 'hover:bg-gray-50/80 border-l-transparent text-gray-600'
             }`}
           >
              <motion.div 
                whileHover={{ x: 2 }}
                className="flex items-center gap-3"
              >
                 <Icon size={16} className={active ? 'text-[#D41B2C]' : 'text-gray-400 group-hover:text-gray-600 transition-colors'} strokeWidth={2.5} />
                 <span className={`uppercase tracking-tight transition-all ${active ? 'font-bold' : 'group-hover:translate-x-0.5'}`}>{label}</span>
              </motion.div>
              {expandable && (
                 <motion.div
                   animate={{ rotate: isOpen ? 180 : 0 }}
                   transition={{ type: "spring", stiffness: 300, damping: 20 }}
                 >
                   <ChevronDown size={16} className={active ? 'text-[#D41B2C]' : 'text-gray-400'} strokeWidth={2.5} />
                 </motion.div>
              )}
           </Link>
        </div>
        
        {expandable && (
           <AnimatePresence initial={false}>
              {isOpen && (
                 <motion.div
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: 'auto', opacity: 1 }}
                   exit={{ height: 0, opacity: 0 }}
                   transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                   className="overflow-hidden bg-gray-50/40"
                 >
                    <div className="pl-8 py-0.5 border-t border-gray-50/50">
                       {children}
                    </div>
                 </motion.div>
              )}
           </AnimatePresence>
        )}
     </div>
  );
}

function SidebarSubItem({ to, label, expandable, children, defaultOpen }: any) {
  const [isOpen, setIsOpen] = useState(defaultOpen || false);

  if (expandable) {
     return (
        <div className="flex flex-col">
           <button 
             onClick={() => setIsOpen(!isOpen)}
             className="flex items-center justify-between py-2 pr-4 text-[10px] text-gray-500 hover:text-[#D41B2C] transition-colors w-full cursor-pointer"
           >
              <div className="flex items-center gap-2">
                 <ChevronRight size={10} className={`text-gray-300 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                 <span className="font-black">{label}</span>
              </div>
              <ChevronDown size={10} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
           </button>
           <AnimatePresence>
              {isOpen && (
                 <motion.div 
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: 'auto', opacity: 1 }}
                   exit={{ height: 0, opacity: 0 }}
                   transition={{ duration: 0.2 }}
                   className="overflow-hidden"
                 >
                    <div className="pl-3 border-l border-gray-100 ml-1.5 mb-1 space-y-0.5">
                       {children}
                    </div>
                 </motion.div>
              )}
           </AnimatePresence>
        </div>
     );
  }

  return (
     <Link to={to} className="flex items-center gap-2 py-2 text-[10px] text-gray-500 hover:text-[#D41B2C] transition-colors">
        <ChevronRight size={10} className="text-gray-300" />
        <span className="font-medium">{label}</span>
     </Link>
  );
}

function SidebarDivisionItem({ to, label, hasResult, pdfUrl, supplementaryPdfUrl }: any) {
 const [isOpen, setIsOpen] = useState(false);
 const [showNotificationPopup, setShowNotificationPopup] = useState(false);

 const openInNewTab = (dataUrl: string) => {
   try {
     if (dataUrl.startsWith('data:')) {
       const base64Content = dataUrl.split(',')[1];
       const mimeType = dataUrl.split(',')[0].split(':')[1].split(';')[0];
       const byteCharacters = atob(base64Content);
       const byteNumbers = new Array(byteCharacters.length);
       for (let i = 0; i < byteCharacters.length; i++) {
         byteNumbers[i] = byteCharacters.charCodeAt(i);
       }
       const byteArray = new Uint8Array(byteNumbers);
       const blob = new Blob([byteArray], { type: mimeType });
       const url = URL.createObjectURL(blob);
       window.open(url, '_blank');
     } else {
       const newTab = window.open();
       if (newTab) {
         newTab.document.write(`<iframe src="${dataUrl}" style="width:100%; height:100%; border:none; margin:0; padding:0;"></iframe>`);
       }
     }
   } catch (e) {
     console.error("New tab fall-through", e);
     const newTab = window.open();
     if (newTab) {
       newTab.document.write(`<iframe src="${dataUrl}" style="width:100%; height:100%; border:none; margin:0; padding:0;"></iframe>`);
     }
   }
 };

 const handleClick = (e: React.MouseEvent) => {
   e.preventDefault();
   if (pdfUrl) {
     openInNewTab(pdfUrl);
   } else {
     setShowNotificationPopup(true);
     setTimeout(() => setShowNotificationPopup(false), 3000);
   }
 };

 return (
   <div className="flex flex-col relative">
     {showNotificationPopup && (
       <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
         <motion.div 
           initial={{ opacity: 0, scale: 0.9, y: 10 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.9, y: 10 }}
           className="bg-gray-800 text-white px-6 py-3 rounded-full shadow-2xl text-[12px] font-bold uppercase tracking-widest flex items-center gap-3 backdrop-blur-sm pointer-events-auto"
         >
           <Info size={16} className="text-yellow-400" />
           <span>Yet to be notified</span>
         </motion.div>
       </div>
     )}
     <button 
       onClick={() => setIsOpen(!isOpen)}
       className="flex items-center justify-between py-1.5 pr-4 text-[10px] text-gray-500 hover:text-[#D41B2C] cursor-pointer transition-all group"
     >
        <div className="flex items-center gap-2">
           <ChevronRight size={10} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-90' : ''} group-hover:text-[#D41B2C]`} />
           <span className="font-black tracking-tight leading-none">{label}</span>
        </div>
        <ChevronDown size={9} className={`text-gray-400 transition-all ${isOpen ? 'rotate-180' : ''}`} />
     </button>

     <AnimatePresence>
       {isOpen && (
         <motion.div
           initial={{ height: 0, opacity: 0 }}
           animate={{ height: 'auto', opacity: 1 }}
           exit={{ height: 0, opacity: 0 }}
           className="overflow-hidden"
         >
           <button 
             onClick={handleClick}
             className="w-full flex items-center justify-between py-1.5 pl-4 pr-3 text-[9px] transition-colors font-black border-l-2 ml-1.5 mb-1 text-[#D41B2C] hover:bg-red-50 border-[#D41B2C] cursor-pointer"
           >
              <span>List Of Shortlisted Candidates</span>
              <ChevronRight size={10} />
           </button>
           {supplementaryPdfUrl && (
             <button 
               onClick={(e) => {
                 e.preventDefault();
                 openInNewTab(supplementaryPdfUrl);
               }}
               className="w-full flex items-center justify-between py-1.5 pl-4 pr-3 text-[9px] transition-colors font-black border-l-2 ml-1.5 mb-1 text-orange-600 hover:bg-orange-50 border-orange-600 cursor-pointer"
             >
                <span>Supplementary List 1</span>
                <ChevronRight size={10} />
             </button>
           )}
         </motion.div>
       )}
     </AnimatePresence>
   </div>
 );
}
