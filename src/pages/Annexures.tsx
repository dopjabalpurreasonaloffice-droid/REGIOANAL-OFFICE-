import React from 'react';
import { MainLayout } from '../components/MainLayout';
import { FileText, Download, ArrowLeft, Info, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const annexures = [
  { id: 1, title: 'Annexure-I: Notification Copy (English)', date: '15.01.2025', size: '2.4 MB' },
  { id: 2, title: 'Annexure-II: Guidelines for Candidates', date: '15.01.2025', size: '1.1 MB' },
  { id: 3, title: 'Annexure-III: Community Category Format (SC/ST)', date: '16.01.2025', size: '0.8 MB' },
  { id: 4, title: 'Annexure-IV: OBC Certificate Format', date: '16.01.2025', size: '0.9 MB' },
  { id: 5, title: 'Annexure-V: Disability Certificate Format', date: '17.01.2025', size: '1.2 MB' },
  { id: 6, title: 'Annexure-VI: Format of Self Declaration', date: '18.01.2025', size: '0.5 MB' },
];

export default function Annexures() {
  return (
    <MainLayout>
      <div className="flex flex-col">
        <div className="flex items-center gap-4 mb-10">
          <Link to="/" className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200">
            <ArrowLeft size={20} className="text-gray-600" />
          </Link>
          <div>
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Official Annexures</h2>
            <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-0.5">Download official formats and notification documents</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {annexures.map((annex, idx) => (
            <motion.div 
              key={annex.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white border border-gray-200 rounded-sm p-4 flex items-center justify-between group hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-red-50 text-[#D41B2C] rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform border border-red-100">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-gray-800 uppercase tracking-tight">{annex.title}</h4>
                  <div className="flex items-center gap-3 mt-1 text-[7px] text-gray-400 font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Calendar size={10} /> {annex.date}</span>
                    <span className="flex items-center gap-1"><Info size={10} /> {annex.size}</span>
                  </div>
                </div>
              </div>
              <button className="bg-gray-900 text-white p-2 rounded-lg hover:bg-[#D41B2C] transition-colors shadow-sm">
                <Download size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-orange-50 rounded-lg border border-orange-100 flex items-start gap-4">
          <Info size={18} className="text-orange-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-black text-orange-900 uppercase tracking-widest mb-1.5">Important Instructions</h4>
            <p className="text-orange-800/80 text-[10px] font-semibold leading-relaxed">
              Candidates are advised to use the prescribed formats provided above for community certificates and disability certificates. 
              Submitting certificates in any other format may lead to rejection during the document verification phase.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
