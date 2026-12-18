import React from 'react';
import { Phone, Clock } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-[#f0f2f5] text-gray-600 font-sans border-t border-gray-200">
      <div className="max-w-full mx-auto px-4 md:px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Logo & Branding */}
          <div className="md:col-span-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-gray-100 shadow-sm flex-shrink-0">
              <span className="text-red-700 font-black text-sm tracking-tighter">IP</span>
            </div>
            <div className="space-y-0.5">
              <h3 className="text-gray-900 font-black text-xs uppercase tracking-tight">India Post</h3>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-tight">GDS ONLINE ENGAGEMENT SYSTEM</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Quick Links</h4>
              <nav className="flex flex-col gap-2">
                <FooterLink label="About" href="#" />
                <FooterLink label="Terms of Use" href="#" />
              </nav>
            </div>
            <div className="space-y-3">
               <div className="h-4 hidden md:block"></div>
               <nav style={{ marginLeft: '70px' }} className="flex flex-col gap-2">
                <FooterLink label="Privacy Policy" href="#" />
                <FooterLink label="Contact Us" href="#" />
              </nav>
            </div>
          </div>

          {/* Help & Support */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] md:text-right">Help & Support</h4>
            <div className="flex flex-col md:items-end gap-1.5">
              <div className="flex items-center gap-2 text-[12px] text-gray-600 font-bold">
                <Phone size={12} className="text-gray-400" />
                <span>Help Desk: 011-23096086</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-gray-600 font-bold">
                <Clock size={12} className="text-gray-400" />
                <span>Mon–Fri, 10 AM – 5 PM</span>
              </div>
              <a 
                href="https://www.indiapost.gov.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-red-700 text-[12px] font-black hover:underline transition-all"
              >
                India Post Official Website
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-[#f0f2f5] py-4 border-t border-gray-200/40 mt-0.5">
        <div className="max-w-full mx-auto px-4 md:px-10 text-center">
           <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] m-0">
             © {currentYear} BUILT WITH DOP ORGANISATION
           </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <a 
      href={href} 
      className="text-[12px] font-bold text-gray-500 hover:text-red-700 transition-colors"
    >
      {label}
    </a>
  );
}
