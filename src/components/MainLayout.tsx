import React from 'react';
import { GovernmentHeader } from './GovernmentHeader';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { Phone, Clock } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans selection:bg-[#D41B2C] selection:text-white pb-12">
      <GovernmentHeader />

      <div className="max-w-full mx-auto px-4 md:px-6 py-4 flex flex-col lg:flex-row gap-6">
        <Sidebar />
        <main className="flex-1 min-w-0">
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
