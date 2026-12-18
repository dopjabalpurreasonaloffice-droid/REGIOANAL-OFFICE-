import React from 'react';
import { MainLayout } from '../components/MainLayout';
import { Phone, Mail, MapPin, Clock, MessageSquare, ArrowLeft, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Helpdesk() {
  return (
    <MainLayout>
      <div className="flex flex-col">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/" className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200">
            <ArrowLeft size={20} className="text-gray-600" />
          </Link>
          <div>
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Technical Helpdesk</h2>
            <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-0.5">Support for registration and application issues</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-sm border border-gray-200 shadow-sm space-y-6"
          >
            <div className="space-y-4">
              <ContactItem 
                icon={Phone} 
                label="Helpline Number" 
                value="011-23096086" 
                desc="Call for immediate technical assistance"
                color="text-blue-600 bg-blue-50"
              />
              <ContactItem 
                icon={Mail} 
                label="Email Support" 
                value="dopregionalofficejabalpur@gmail.com" 
                desc="Expect response within 24-48 working hours"
                color="text-[#D41B2C] bg-red-50"
              />
              <ContactItem 
                icon={Clock} 
                label="Operational Hours" 
                value="10:00 AM - 05:00 PM" 
                desc="Monday to Friday (Excluding Holidays)"
                color="text-orange-600 bg-orange-50"
              />
            </div>
            
            <div className="pt-6 border-t border-gray-50">
               <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Official Headquarters</h4>
               <div className="flex gap-3">
                  <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 border border-gray-100">
                     <MapPin size={16} className="text-gray-400" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-800 leading-relaxed uppercase tracking-tight">
                      Directorate of Posts, Dak Bhawan, <br/>
                      Sansad Marg, New Delhi - 110001
                    </p>
                  </div>
               </div>
            </div>
          </motion.div>

          <div className="space-y-4">
             <div className="bg-gray-900 text-white p-6 rounded-sm shadow-md relative overflow-hidden">
                <HelpCircle size={60} className="absolute -right-4 -bottom-4 text-white/5" />
                <h3 className="text-sm font-black uppercase tracking-tight mb-2">Common FAQ</h3>
                <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest leading-relaxed mb-6">
                  Forgot registration? Photo issues? <br/> Check quick guides.
                </p>
                <button className="bg-white text-gray-900 px-6 py-2 rounded-sm font-black text-[9px] uppercase tracking-widest hover:bg-gray-100 transition-all">
                  Visit FAQ Center
                </button>
             </div>
 
             <div className="bg-blue-600 text-white p-6 rounded-sm shadow-md relative overflow-hidden">
                <MessageSquare size={60} className="absolute -right-4 -bottom-4 text-white/5" />
                <h3 className="text-sm font-black uppercase tracking-tight mb-2">Raise a Query</h3>
                <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest leading-relaxed mb-6">
                  Issue not resolved? <br/> Submit technical ticket.
                </p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-sm font-black text-[9px] uppercase tracking-widest hover:bg-gray-100 transition-all">
                  Open Ticket
                </button>
             </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

function ContactItem({ icon: Icon, label, value, desc, color }: any) {
  return (
    <div className="flex gap-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${color}`}>
        <Icon size={18} strokeWidth={2.5} />
      </div>
      <div>
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
        <p className="text-[11px] font-black text-gray-900 tracking-tight leading-none mb-1">{value}</p>
        <p className="text-[8px] font-bold text-gray-400/80 uppercase tracking-tighter">{desc}</p>
      </div>
    </div>
  );
}
