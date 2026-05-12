import React from 'react';
import { MainLayout } from '../components/MainLayout';
import { Bell, ArrowLeft, Download, Calendar, Tag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'motion/react';

const notifications = [
  { id: 1, title: 'Notification for Special Drive', date: '15.01.2025', lang: 'English', category: 'General' },
  { id: 2, title: 'विशेष अभियान के लिए अधिसूचना', date: '15.01.2025', lang: 'Hindi', category: 'General' },
  { id: 3, title: 'Circle Wise Posts Notified for July 2025', date: '10.07.2025', lang: 'English', category: 'Circlewise' },
  { id: 4, title: 'Schedule of Verification for Schedule-II candidates', date: '05.05.2025', lang: 'English', category: 'Important' },
];

export default function Notifications() {
  const { subCategory } = useParams();

  const filtered = notifications.filter(n => {
    if (subCategory === 'english') return n.lang === 'English';
    if (subCategory === 'hindi') return n.lang === 'Hindi';
    if (subCategory === 'circlewise') return n.category === 'Circlewise';
    return true;
  });

  const getTitle = () => {
    if (subCategory === 'english') return 'English Notifications';
    if (subCategory === 'hindi') return 'Hindi Notifications / अधिसूचनाएं';
    if (subCategory === 'circlewise') return 'Circlewise Vacancy Notifications';
    return 'All Notifications';
  };

  return (
    <MainLayout>
      <div className="flex flex-col">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/" className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200">
            <ArrowLeft size={20} className="text-gray-600" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">{getTitle()}</h2>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Official publication of recruitment schedules and lists</p>
          </div>
        </div>

        <div className="space-y-4">
          {filtered.map((note, idx) => (
             <motion.div 
               key={note.id}
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: idx * 0.05 }}
               className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-md transition-shadow"
             >
                <div className="flex gap-4">
                   <div className="w-12 h-12 bg-red-50 text-[#D41B2C] rounded-xl flex items-center justify-center shrink-0">
                      <Bell size={24} />
                   </div>
                   <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="bg-gray-100 text-gray-500 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">{note.lang}</span>
                        <span className="bg-blue-50 text-blue-600 text-[9px] font-black px-2 py-0.5 rounded-full uppercase">{note.category}</span>
                      </div>
                      <h4 className="text-base font-black text-gray-800 tracking-tight leading-snug">{note.title}</h4>
                      <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase flex items-center gap-1">
                        <Calendar size={12} /> Published on: {note.date}
                      </p>
                   </div>
                </div>
                <button className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 justify-center hover:bg-[#D41B2C] transition-colors">
                   <Download size={14} /> Download PDF
                </button>
             </motion.div>
          ))}
          
          {filtered.length === 0 && (
            <div className="text-center py-20">
               <Tag size={48} className="mx-auto text-gray-200 mb-4" />
               <p className="text-gray-400 font-bold uppercase text-xs tracking-widest">No notifications found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
