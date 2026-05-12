import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/MainLayout';
import { Users, Search, MapPin, Building2, ChevronRight, ArrowLeft } from 'lucide-react';
import { api } from '../lib/api';
import { Vacancy } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function VacantPosts() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    api.getVacancies().then(data => {
      setVacancies(data);
      setLoading(false);
    });
  }, []);

  const filtered = vacancies.filter(v => 
    v.division.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.officeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.postName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link to="/" className="p-2 hover:bg-white rounded-full transition-colors border border-transparent hover:border-gray-200">
              <ArrowLeft size={20} className="text-gray-600" />
            </Link>
            <div>
              <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight">Vacant Posts</h2>
              <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-0.5">Live vacancies available for engagement</p>
            </div>
          </div>
          <div className="bg-white px-4 py-1.5 rounded-full border border-gray-200 shadow-sm flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] font-black text-gray-600 uppercase tracking-tighter">{vacancies.length} Posts Active</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6 max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
          <input 
            type="text" 
            placeholder="SEARCH BY DIVISION, OFFICE OR POST..."
            className="w-full bg-white border border-gray-200 rounded-lg py-2.5 pl-11 pr-4 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:ring-1 focus:ring-[#D41B2C]/20 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400 font-bold uppercase text-sm tracking-widest">Loading Live Vacancies...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((vacancy, idx) => (
              <motion.div 
                key={vacancy.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-sm border border-gray-200 shadow-sm hover:shadow-md transition-all p-4 flex flex-col group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                    <Building2 size={16} />
                  </div>
                  <span className="bg-orange-50 text-orange-700 px-2 py-0.5 rounded-sm text-[8px] font-black uppercase tracking-tighter">
                    {vacancy.category}
                  </span>
                </div>
                
                <h4 className="text-[12px] font-black text-gray-900 uppercase tracking-tight mb-2 group-hover:text-[#D41B2C] transition-colors line-clamp-1">
                  {vacancy.postName}
                </h4>
                
                <div className="space-y-2 mt-auto">
                  <div className="flex items-center gap-2 text-gray-500 font-bold uppercase text-[8px] tracking-widest">
                    <MapPin size={12} className="text-gray-300" />
                    <span>{vacancy.division} Division</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 font-bold uppercase text-[8px] tracking-widest">
                    <Building2 size={12} className="text-gray-300" />
                    <span>{vacancy.officeName}</span>
                  </div>
                  <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                    <div className="text-[8px] font-black text-gray-400">Salary: <span className="text-gray-900">₹{vacancy.salary}</span></div>
                    <div className="text-[#D41B2C] font-black text-[8px] uppercase tracking-widest flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Apply Now <ChevronRight size={10} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-200">
            <Users size={32} className="mx-auto text-gray-200 mb-2" />
            <h3 className="text-sm font-black text-gray-800 uppercase tracking-tight">No vacancies found</h3>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Try searching with a different keyword.</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
