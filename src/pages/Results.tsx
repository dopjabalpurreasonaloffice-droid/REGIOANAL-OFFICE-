import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/MainLayout';
import { 
  FileText, Search, MapPin, ChevronRight, Download, Users, Calendar, ArrowLeft, Globe, 
  ChevronDown, CheckCircle2
} from 'lucide-react';
import { api } from '../lib/api';
import { DivisionResult, ShortlistedCandidate } from '../types';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

const MP_DIVISIONS = [
  "Bhopal", "Vidisha", "Sagar", "Sehore", "Guna", "Narmadapuram", 
  "Indore - City & Mofussil", "Ratlam", "Ujjain", "Dhar", "Khandwa", 
  "Mandsaur", "Jabalpur", "Chhatarpur", "Damoh", "Katni", "Narsinghpur", 
  "Rewa", "Gwalior", "Bhind", "Shivpuri", "Datia", "Balaghat", 
  "Shahdol", "RMS MP", "RMS Jabalpur", "RMS Indore", "Mandla", 
  "Chhindwara", "Sidhi"
];

const CIRCLES = ["Madhya Pradesh"];

export default function Results() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [results, setResults] = useState<DivisionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCircle, setSelectedCircle] = useState<string | null>(null);
  const [selectedDivision, setSelectedDivision] = useState<DivisionResult | null>(null);

  useEffect(() => {
    fetchData();
    const circleParam = searchParams.get('circle');
    if (circleParam === 'MadhyaPradesh' || !circleParam) {
      setSelectedCircle('Madhya Pradesh');
    }
  }, [searchParams]);

  useEffect(() => {
    if (results.length > 0) {
      const divisionParam = searchParams.get('division');
      if (divisionParam) {
        const matchingDiv = results.find(r => r.division === divisionParam);
        if (matchingDiv) {
          if (matchingDiv.pdfUrl) {
            openInNewTab(matchingDiv.pdfUrl);
            setSearchParams({ circle: searchParams.get('circle') || 'Madhya Pradesh' }, { replace: true });
          } else {
            setSelectedDivision(matchingDiv);
          }
        }
      } else {
        setSelectedDivision(null);
      }
    }
  }, [searchParams, results, setSearchParams]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await api.getResults();
      setResults(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const filteredDivisionsList = MP_DIVISIONS.filter(div => 
    div.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  const handleCircleSelect = (circle: string) => {
    setSelectedCircle(circle);
    setSearchParams({ circle: circle.replace(/\s+/g, '') });
  };

  // 1. DETAIL VIEW (Table of candidates)
  if (selectedDivision) {
    return (
      <MainLayout>
        <div className="flex flex-col">
           <button 
             onClick={() => setSelectedDivision(null)}
             className="flex items-center gap-2 text-[#D41B2C] font-black text-xs uppercase tracking-widest mb-8 hover:translate-x-[-4px] transition-transform"
           >
              <ArrowLeft size={16} /> Back to Division List
           </button>

           <div className="bg-white border border-gray-200 shadow-sm overflow-hidden mb-8">
              <div className="bg-[#D41B2C] text-white p-6 md:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                 <div>
                    <h1 className="text-3xl font-black uppercase tracking-tighter leading-none">{selectedDivision.title}</h1>
                    <p className="text-[11px] font-black uppercase tracking-[0.25em] opacity-80 mt-2">{selectedCircle} Circle — {selectedDivision.division} Division</p>
                 </div>
                 <div className="flex gap-4">
                    {selectedDivision.pdfUrl ? (
                        <button 
                         onClick={() => openInNewTab(selectedDivision.pdfUrl!)} 
                          
                         
                         className="bg-white text-[#D41B2C] px-8 py-3.5 rounded-sm font-black text-[11px] uppercase tracking-widest flex items-center gap-3 hover:bg-gray-50 transition-all shadow-2xl hover:scale-105 active:scale-95"
                       >
                          <FileText size={18} /> View Shortlisted PDF
                       </button>
                    ) : (
                       <div className="bg-black/20 text-white/50 px-8 py-3.5 rounded-sm font-black text-[11px] uppercase tracking-widest border border-white/10">
                          PDF Not Available
                       </div>
                    )}
                 </div>
              </div>

              <div className="p-6 bg-gray-50/80 border-b border-gray-100 flex flex-wrap gap-12">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-[#D41B2C]">
                        <Calendar size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Released Date</p>
                        <p className="text-sm font-black text-gray-800">{format(new Date(selectedDivision.updatedAt), 'dd MMMM yyyy')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Users size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Shortlisted</p>
                        <p className="text-sm font-black text-gray-800">{selectedDivision.candidates.length} Candidates</p>
                    </div>
                  </div>
              </div>

              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-[#0f172a] text-white text-[10px] font-black uppercase tracking-widest">
                       <tr>
                          <th className="px-6 py-5">S.No</th>
                          <th className="px-6 py-5">Registration</th>
                          <th className="px-6 py-5">Candidate Name</th>
                          <th className="px-6 py-5">Marks %</th>
                          <th className="px-6 py-5">Verification Office</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {selectedDivision.candidates.map((cand, idx) => (
                          <tr key={idx} className="hover:bg-red-50/30 transition-colors group">
                             <td className="px-6 py-4 text-xs font-bold text-gray-400">{cand.sno}</td>
                             <td className="px-6 py-4 text-[11px] font-black text-[#D41B2C] font-mono group-hover:scale-105 transition-transform">{cand.registrationNumber}</td>
                             <td className="px-6 py-4 text-[14px] font-bold text-gray-900 font-serif">{cand.candidateName}</td>
                             <td className="px-6 py-4">
                                <span className="text-[12px] font-black text-green-700 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                                    {cand.percentage}
                                </span>
                             </td>
                             <td className="px-6 py-4 text-[10px] font-bold text-gray-500 uppercase leading-snug">{cand.documentsToVerifiedWith}</td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
                 {selectedDivision.candidates.length === 0 && (
                    <div className="p-32 text-center">
                       <FileText size={48} className="mx-auto text-gray-100 mb-4" />
                       <p className="text-gray-300 font-black uppercase tracking-widest text-sm">No digital data found for this list</p>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
       <div className="flex flex-col">
          <div className="flex flex-col gap-12 items-start">
             {/* Search within list */}
             <div className="w-full bg-white border border-gray-200 shadow-sm overflow-hidden p-4">
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-2">
                      <MapPin size={20} className="text-[#D41B2C]" />
                      <h2 className="text-lg font-black uppercase tracking-tighter leading-tight">Madhya Pradesh Circle</h2>
                   </div>
                   <div className="bg-gray-100 px-3 py-1 rounded text-[9px] font-black uppercase tracking-widest text-gray-500">
                      30 Divisions
                   </div>
                </div>
                <div className="relative">
                   <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                   <input 
                      type="text" 
                      placeholder="Search Division..." 
                      className="w-full h-12 pl-12 pr-4 text-[11px] font-black uppercase tracking-widest outline-none border border-gray-200 focus:border-[#D41B2C] rounded-lg transition-all"
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                   />
                </div>
             </div>

             {/* Division List */}
             <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDivisionsList.map((divName, index) => {
                   const res = results.find(r => r.division === divName);
                   return (
                      <div 
                        key={divName}
                        className={`w-full p-6 flex flex-col justify-between gap-4 transition-all bg-white border border-gray-100 rounded-xl ${res ? 'hover:shadow-md' : 'opacity-40 grayscale bg-gray-50/30'}`}
                      >
                         <div className="flex items-start justify-between">
                            <div className="flex items-center gap-4">
                               <span className="text-[10px] font-black text-gray-300 w-4">{index + 1}</span>
                               <div className="space-y-0.5">
                                   <h3 className={`text-[12px] font-black uppercase tracking-tight ${res ? 'text-gray-800' : 'text-gray-400'}`}>
                                       {divName} Division
                                   </h3>
                                   {res && (
                                     <span className="text-[8px] font-bold text-green-600 uppercase flex items-center gap-1">
                                       <CheckCircle2 size={10} /> List Published
                                     </span>
                                   )}
                               </div>
                            </div>
                            {!res && (
                               <span className="text-[8px] font-black uppercase text-gray-400 bg-gray-100 px-2 py-0.5 rounded">Awaited</span>
                            )}
                         </div>

                         {res && (
                            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-50 mt-1">
                               <button 
                                 onClick={() => {
                                   if (res.pdfUrl) {
                                     openInNewTab(res.pdfUrl);
                                   } else {
                                     setSelectedDivision(res);
                                   }
                                 }}
                                 className="flex-1 min-w-[120px] bg-red-50 text-[#D41B2C] hover:bg-red-100/80 transition-all py-2 px-3 text-[9px] font-black uppercase tracking-wider text-center flex items-center justify-center gap-1 border border-red-200 cursor-pointer rounded-lg"
                               >
                                  <FileText size={12} /> Shortlisted List
                               </button>
                               {res.supplementaryPdfUrl && (
                                  <button 
                                    onClick={() => openInNewTab(res.supplementaryPdfUrl!)}
                                    className="flex-1 min-w-[120px] bg-orange-50 text-orange-600 hover:bg-orange-100/80 transition-all py-2 px-3 text-[9px] font-black uppercase tracking-wider text-center flex items-center justify-center gap-1 border border-orange-200 cursor-pointer rounded-lg"
                                  >
                                     <FileText size={12} /> Supplementary 1
                                  </button>
                               )}
                            </div>
                         )}
                      </div>
                   );
                })}
             </div>
          </div>
       </div>

       <style dangerouslySetInnerHTML={{ __html: `
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
          .custom-scrollbar::-webkit-scrollbar-track { background: #f8fafc; }
          .custom-scrollbar::-webkit-scrollbar-thumb { background: #D41B2C; border-radius: 10px; }
       ` }} />
    </MainLayout>
  );
}
