import React from 'react';
import { GovernmentHeader } from './GovernmentHeader';
import { Sidebar } from './Sidebar';
import { Phone, Clock } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans selection:bg-[#D41B2C] selection:text-white pb-12">
      <GovernmentHeader />

      <div className="max-w-[1280px] mx-auto px-4 py-4 flex flex-col lg:flex-row gap-4">
        <Sidebar />
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>

      {/* Page Footer Info */}
      <div className="max-w-[1280px] mx-auto px-4 mt-8 flex flex-col md:flex-row justify-between items-start pt-8 border-t border-gray-200 text-[10px] font-medium text-gray-500 gap-8">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#f3f4f6] rounded-full flex items-center justify-center text-[#D41B2C] font-bold border border-gray-200 italic shadow-inner">IP</div>
            <div>
               <p className="font-bold text-gray-900">India Post</p>
               <p className="uppercase tracking-tight">GDS Online Engagement System</p>
            </div>
         </div>
         <div className="flex-1 max-w-md">
            <p className="uppercase font-bold text-gray-400 mb-2">Quick Links</p>
            <div className="grid grid-cols-2 gap-y-1">
               <button className="text-left hover:text-[#D41B2C]">About</button>
               <button className="text-left hover:text-[#D41B2C]">Privacy Policy</button>
               <button className="text-left hover:text-[#D41B2C]">Terms of Use</button>
               <button className="text-left hover:text-[#D41B2C]">Contact Us</button>
               <button className="text-left hover:text-[#D41B2C]">RTI</button>
               <button className="text-left hover:text-[#D41B2C]">Sitemap</button>
            </div>
         </div>
         <div>
            <p className="uppercase font-bold text-gray-400 mb-2">Help & Support</p>
            <p className="flex items-center gap-1"><Phone size={10} /> Help Desk: 011-23096086</p>
            <p><Clock size={10} className="inline mr-1" /> Mon–Fri, 10 AM – 5 PM</p>
            <p className="text-[#D41B2C] font-bold mt-1 text-left">India Post Official Website</p>
         </div>
      </div>
      <div className="text-center mt-12 py-4 border-t border-gray-200 text-[9px] text-gray-400 font-bold uppercase tracking-widest">
         © 2026 Built With Dop Organisation
      </div>
    </div>
  );
}
