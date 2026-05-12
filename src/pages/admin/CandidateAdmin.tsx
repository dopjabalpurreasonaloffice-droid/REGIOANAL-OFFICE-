import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  BarChart3,
  LayoutDashboard, 
  UserPlus, 
  Users, 
  FileCheck, 
  Building2, 
  FileText, 
  CreditCard,
  LogOut,
  Printer,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
  Home as HomeIcon,
  ChevronRight,
  ChevronDown,
  TrendingDown,
  TrendingUp,
  MapPin,
  Calendar,
  AlertCircle,
  Save,
  Upload,
  X,
  Search,
  Filter,
  Plus,
  Check,
  Trash2,
  Download
} from 'lucide-react';
import { api } from '../../lib/api';
import { Candidate, Vacancy, PostType, OfficialUpdate, DivisionResult, ShortlistedCandidate } from '../../types';
import { format } from 'date-fns';
import { GovernmentHeader } from '../../components/GovernmentHeader';
import { motion, AnimatePresence } from 'motion/react';

type Module = 'dashboard' | 'register' | 'supplementary' | 'manage' | 'docs' | 'vacancy' | 'slips' | 'fees' | 'notifications' | 'results';

export default function CandidateAdmin() {
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [results, setResults] = useState<DivisionResult[]>([]);
  const [selectedResultDivision, setSelectedResultDivision] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const userTier = localStorage.getItem('userTier');
    if (userTier !== 'admin') {
      navigate('/admin/login');
      return;
    }
    
    refreshData();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, [navigate]);

  const refreshData = async () => {
    const [c, v, r] = await Promise.all([api.getCandidates(), api.getVacancies(), api.getResults()]);
    setCandidates(c);
    setVacancies(v);
    setResults(r || []);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col font-sans overflow-hidden">
      {/* 1. Global Header */}
      <header className="z-[60]">
        <GovernmentHeader showNav={false} showMarquee={false} />
      </header>

      {/* 2. Red Sub-header */}
      <div className="bg-[#b91c1c] text-white py-3 px-6 flex items-center justify-between z-50 text-[10px] md:text-[11px] font-black uppercase tracking-widest shadow-xl">
         <div className="flex items-center gap-4">
            <span className="bg-white text-black px-3 py-1 rounded">ADMIN</span>
            <span className="hidden lg:inline opacity-90">GDS Recruitment Management System — Secure Admin Area | All actions are logged and monitored | Regional Office Jabalpur</span>
         </div>
         <div className="hidden sm:block opacity-80">
            JBP REGIONAL OFFICE — MADHYA PRADESH CIRCLE
         </div>
      </div>

      {/* 3. Dark Action Bar */}
      <div className="bg-[#0f172a] text-white py-3 px-6 flex justify-between items-center z-40 shadow-lg border-b border-white/5">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2 opacity-90 text-[11px] font-black uppercase tracking-tighter">
              <MapPin size={16} className="text-red-500" strokeWidth={3} />
              <span>GDS RECRUITMENT — ADMIN</span>
           </div>
           <button 
             onClick={() => setActiveModule('dashboard')}
             className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded border border-white/10 transition-all text-[10px] font-bold uppercase tracking-widest"
           >
              <HomeIcon size={14} /> Home Page
           </button>
        </div>
        <div className="flex items-center gap-8">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-600 border-2 border-red-400/30 rounded-full flex items-center justify-center font-bold text-xs shadow-inner uppercase">j</div>
              <span className="text-[11px] font-black tracking-tight text-gray-300">jbpinsp481666</span>
           </div>
           <button 
             onClick={handleLogout} 
             className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors text-[10px] font-black uppercase border-l border-white/10 pl-8"
           >
              <LogOut size={16} strokeWidth={2.5} /> Logout
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* 4. Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 shrink-0 overflow-y-auto z-30">
          <div className="px-6 py-6 border-b border-gray-100 mb-2">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">NAVIGATION</h3>
          </div>
          <nav className="px-3 space-y-1">
             <SidebarItem active={activeModule === 'dashboard'} label="Home Page" icon={HomeIcon} onClick={() => setActiveModule('dashboard')} />
             <SidebarItem active={false} label="Public Portal" icon={ExternalLink} onClick={() => navigate('/')} />
             <SidebarItem active={activeModule === 'dashboard'} label="Dashboard" icon={LayoutDashboard} onClick={() => setActiveModule('dashboard')} />
             <SidebarItem active={activeModule === 'register'} label="Register Candidate" icon={UserPlus} onClick={() => setActiveModule('register')} />
             <SidebarItem active={activeModule === 'supplementary'} label="Supplementary Reg." icon={FileText} onClick={() => setActiveModule('supplementary')} />
             <SidebarItem active={activeModule === 'manage'} label="Candidate Management" icon={Users} onClick={() => setActiveModule('manage')} />
             <SidebarItem active={activeModule === 'docs'} label="Document Management" icon={FileCheck} onClick={() => setActiveModule('docs')} />
             <SidebarItem active={activeModule === 'fees'} label="Fee Status" icon={CreditCard} onClick={() => setActiveModule('fees')} />
             <SidebarItem active={activeModule === 'vacancy'} label="Vacancy Management" icon={Building2} onClick={() => setActiveModule('vacancy')} />
             <SidebarItem active={activeModule === 'slips'} label="Slip Generate" icon={Printer} onClick={() => setActiveModule('slips')} />
             <AdminSidebarExpandableItem active={activeModule === 'results'} label="Results Section" icon={FileCheck}>
                <AdminSidebarSubItem label="Madhya Pradesh" defaultOpen>
                   {MADHYA_PRADESH_DIVISIONS.map(div => {
                      const res = results.find(r => r.division === div);
                      return (
                         <AdminSidebarDivisionItem 
                            key={div} 
                            label={div} 
                            hasResult={!!res}
                            onClick={() => {
                               setActiveModule('results');
                               setSelectedResultDivision(div);
                            }}
                         />
                      );
                   })}
                </AdminSidebarSubItem>
             </AdminSidebarExpandableItem>
             <SidebarItem active={activeModule === 'notifications'} label="Notifications" icon={AlertCircle} onClick={() => setActiveModule('notifications')} />
          </nav>
        </aside>

        {/* 5. Main Content Area */}
        <main className="flex-1 overflow-y-auto p-10 bg-[#f8fafc]">
          {activeModule === 'dashboard' && (
            <div className="space-y-12 max-w-[1400px] mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
               {/* Welcome Message */}
               <div className="space-y-2">
                  <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase flex items-center gap-3">
                     Welcome back, jbpinsp481666 👋
                  </h2>
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-3">
                     <Calendar size={14} className="text-red-500" />
                     {format(currentTime, 'EEEE, dd MMMM yyyy')} <span className="opacity-40">•</span> {format(currentTime, 'HH:mm:ss a')}
                  </p>
               </div>

               {/* Stats Grid */}
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  <StatCard 
                    label="Total Candidates" 
                    value={candidates.length} 
                    icon={Users} 
                    color="blue" 
                  />
                  <StatCard 
                    label="Approved" 
                    value={candidates.filter(c => c.status === 'Approved').length} 
                    icon={CheckCircle2} 
                    color="green" 
                    subLabel="Cleared for posting"
                  />
                  <StatCard 
                    label="Rejected" 
                    value={candidates.filter(c => c.status === 'Rejected').length} 
                    icon={XCircle} 
                    color="red" 
                    subLabel="Not meeting criteria"
                  />
                  <StatCard 
                    label="Pending Review" 
                    value={candidates.filter(c => c.status === 'Pending').length} 
                    icon={Clock} 
                    color="orange" 
                    subLabel="Awaiting action"
                  />
               </div>

               {/* Charts Placeholders */}
               <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                  <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden flex flex-col min-h-[400px]">
                     <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                           <TrendingUp size={18} className="text-blue-500" />
                           <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Circle-wise Statistics</h3>
                        </div>
                     </div>
                     <div className="flex-1 flex flex-col items-center justify-center p-10 text-gray-300">
                        <BarChart3 size={64} strokeWidth={1} className="opacity-20 mb-4" />
                        <p className="text-[11px] font-bold uppercase tracking-widest">No data available</p>
                     </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden flex flex-col min-h-[400px]">
                     <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
                        <div className="flex items-center gap-3">
                           <TrendingDown size={18} className="text-red-500" />
                           <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Division-wise Statistics</h3>
                        </div>
                     </div>
                     <div className="flex-1 flex flex-col items-center justify-center p-10 text-gray-300">
                        <BarChart3 size={64} strokeWidth={1} className="opacity-20 mb-4" />
                        <p className="text-[11px] font-bold uppercase tracking-widest">No data available</p>
                     </div>
                  </div>
               </div>
            </div>
          )}
          {activeModule === 'register' && <RegisterForm onSave={() => { refreshData(); setActiveModule('manage'); }} />}
          {activeModule === 'supplementary' && <SupplementaryRegistration onSave={() => { refreshData(); setActiveModule('manage'); }} />}
          {activeModule === 'manage' && <CandidateTable candidates={candidates} onUpdate={refreshData} />}
          {activeModule === 'vacancy' && <VacancyManager vacancies={vacancies} onUpdate={refreshData} />}
          {activeModule === 'fees' && <FeeStatusManager candidates={candidates} onUpdate={refreshData} />}
          {activeModule === 'docs' && <DocumentManager candidates={candidates} />}
          {activeModule === 'slips' && <SlipGallery candidates={candidates} />}
          {activeModule === 'results' && (
            <ResultsManager 
              results={results} 
              onUpdate={refreshData} 
              initialDivision={selectedResultDivision} 
              onResetDivision={() => setSelectedResultDivision(null)}
            />
          )}
          {activeModule === 'notifications' && <Notifications />}
        </main>
      </div>
    </div>
  );
}

const MADHYA_PRADESH_DIVISIONS = [
  "Bhopal", "Vidisha", "Sagar", "Sehore", "Guna", "Narmadapuram", 
  "Indore - City & Mofussil", "Ratlam", "Ujjain", "Dhar", "Khandwa", 
  "Mandsaur", "Jabalpur", "Chhatarpur", "Damoh", "Katni", "Narsinghpur", 
  "Rewa", "Gwalior", "Bhind", "Shivpuri", "Datia", "Balaghat", 
  "Shahdol", "RMS MP", "RMS Jabalpur", "RMS Indore", "Mandla", 
  "Chhindwara", "Sidhi"
];

function ResultsManager({ results, onUpdate, initialDivision, onResetDivision }: { results: DivisionResult[], onUpdate: () => void, initialDivision: string | null, onResetDivision: () => void }) {
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState<'list' | 'edit'>('list');
  const [currentResult, setCurrentResult] = useState<Partial<DivisionResult>>({
    division: '',
    title: '',
    candidates: []
  });

  useEffect(() => {
    if (initialDivision) {
      handleCreateNew(initialDivision);
      onResetDivision();
    }
  }, [initialDivision]);

  const handleCreateNew = (division: string) => {
    const existing = results.find(r => r.division === division);
    if (existing) {
      setCurrentResult(existing);
    } else {
      setCurrentResult({
        division,
        title: `Shortlisted Candidates List - ${division} Division`,
        candidates: []
      });
    }
    setActiveView('edit');
  };

  const handleAddCandidateRow = () => {
    const newCandidate: ShortlistedCandidate = {
      sno: ((currentResult.candidates?.length || 0) + 1).toString(),
      division: currentResult.division || '',
      office: '',
      post: '',
      community: '',
      registrationNumber: '',
      candidateName: '',
      percentage: '',
      allottedAs: '',
      documentsToVerifiedWith: ''
    };
    setCurrentResult({
      ...currentResult,
      candidates: [...(currentResult.candidates || []), newCandidate]
    });
  };

  const handleUpdateCandidate = (index: number, fields: Partial<ShortlistedCandidate>) => {
    const updated = [...(currentResult.candidates || [])];
    updated[index] = { ...updated[index], ...fields };
    setCurrentResult({ ...currentResult, candidates: updated });
  };

  const handleRemoveCandidate = (index: number) => {
    const updated = [...(currentResult.candidates || [])];
    updated.splice(index, 1);
    setCurrentResult({ ...currentResult, candidates: updated });
  };

  const handleSaveResult = async () => {
    if (!currentResult.division) return;
    setLoading(true);
    try {
      const id = currentResult.id || currentResult.division.toLowerCase().replace(/\s+/g, '-');
      await api.updateResult(id, currentResult);
      alert("Results updated successfully!");
      setActiveView('list');
      onUpdate();
    } catch (err) {
      alert("Failed to save result.");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This will delete the result list for this division.")) return;
    setLoading(true);
    await api.deleteResult(id);
    onUpdate();
    setLoading(false);
  };

  if (activeView === 'edit') {
    return (
      <div className="space-y-8 animate-in fade-in slide-in-from-right-5 duration-300">
         <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div>
               <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Edit Result: {currentResult.division}</h2>
               <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Add or modify shortlisted candidates for this division.</p>
            </div>
            <button onClick={() => setActiveView('list')} className="text-gray-400 hover:text-gray-900 transition-colors uppercase text-[11px] font-black tracking-widest flex items-center gap-2">
               <ChevronRight className="rotate-180" size={16} /> Back to Divisions
            </button>
         </div>

         <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Result Title</label>
                  <input 
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:border-red-500 outline-none transition-all"
                    value={currentResult.title}
                    onChange={e => setCurrentResult({...currentResult, title: e.target.value})}
                  />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Portal PDF URL (Optional)</label>
                  <input 
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:border-red-500 outline-none transition-all"
                    placeholder="Link to full PDF document..."
                    value={currentResult.pdfUrl || ''}
                    onChange={e => setCurrentResult({...currentResult, pdfUrl: e.target.value})}
                  />
               </div>
            </div>

            <div className="pt-6">
               <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[12px] font-black text-gray-800 uppercase tracking-widest">Candidate Table</h3>
                  <button 
                    onClick={handleAddCandidateRow}
                    className="bg-green-600 text-white px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-green-700 transition-all"
                  >
                     <Plus size={14} /> Add Candidate
                  </button>
               </div>

               <div className="overflow-x-auto border border-gray-100 rounded-2xl">
                  <table className="w-full text-left">
                     <thead className="bg-gray-50 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                        <tr>
                           <th className="px-4 py-3">S.No</th>
                           <th className="px-4 py-3">Office</th>
                           <th className="px-4 py-3">Post</th>
                           <th className="px-4 py-3">Candidate Name</th>
                           <th className="px-4 py-3">Reg. Number</th>
                           <th className="px-4 py-3">Marks %</th>
                           <th className="px-4 py-3">Verif. Office</th>
                           <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {currentResult.candidates?.map((cand, idx) => (
                           <tr key={idx} className="hover:bg-gray-50/30 transition-colors">
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-10 bg-transparent text-xs font-bold text-gray-600 text-center outline-none"
                                   value={cand.sno}
                                   onChange={e => handleUpdateCandidate(idx, { sno: e.target.value })}
                                 />
                              </td>
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-full min-w-[100px] border border-gray-100 rounded bg-white px-2 py-1 text-xs font-bold text-gray-600 outline-none focus:border-red-500"
                                   value={cand.office}
                                   onChange={e => handleUpdateCandidate(idx, { office: e.target.value })}
                                 />
                              </td>
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-full min-w-[80px] border border-gray-100 rounded bg-white px-2 py-1 text-xs font-bold text-gray-600 outline-none focus:border-red-500"
                                   value={cand.post}
                                   onChange={e => handleUpdateCandidate(idx, { post: e.target.value })}
                                 />
                              </td>
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-full min-w-[120px] border border-gray-100 rounded bg-white px-2 py-1 text-xs font-bold text-gray-600 outline-none focus:border-red-500 font-serif"
                                   value={cand.candidateName}
                                   onChange={e => handleUpdateCandidate(idx, { candidateName: e.target.value })}
                                 />
                              </td>
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-full min-w-[100px] border border-gray-100 rounded bg-white px-2 py-1 text-xs font-black text-slate-800 outline-none focus:border-red-500"
                                   value={cand.registrationNumber}
                                   onChange={e => handleUpdateCandidate(idx, { registrationNumber: e.target.value })}
                                 />
                              </td>
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-full min-w-[60px] border border-gray-100 rounded bg-white px-2 py-1 text-xs font-black text-red-600 outline-none focus:border-red-500"
                                   value={cand.percentage}
                                   onChange={e => handleUpdateCandidate(idx, { percentage: e.target.value })}
                                 />
                              </td>
                              <td className="px-2 py-2">
                                 <input 
                                   className="w-full min-w-[120px] border border-gray-100 rounded bg-white px-2 py-1 text-[10px] font-bold text-gray-500 outline-none focus:border-red-500"
                                   value={cand.documentsToVerifiedWith}
                                   onChange={e => handleUpdateCandidate(idx, { documentsToVerifiedWith: e.target.value })}
                                 />
                              </td>
                              <td className="px-4 py-2 text-right">
                                 <button onClick={() => handleRemoveCandidate(idx)} className="text-gray-300 hover:text-red-500">
                                    <Trash2 size={16} />
                                 </button>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
                  {(!currentResult.candidates || currentResult.candidates.length === 0) && (
                     <div className="p-20 text-center text-gray-300 text-xs font-bold uppercase tracking-widest italic">
                        No candidates added yet
                     </div>
                  )}
               </div>
            </div>

            <div className="pt-8 border-t border-gray-100 flex justify-end gap-6">
               <button onClick={() => setActiveView('list')} className="px-8 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest text-gray-400 hover:bg-gray-50">Cancel</button>
               <button 
                 onClick={handleSaveResult}
                 disabled={loading}
                 className="bg-[#b91c1c] text-white px-10 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl flex items-center gap-3 hover:translate-y-[-2px] active:translate-y-0 transition-all"
               >
                  {loading ? 'Saving...' : <><Save size={18} /> Update Results</>}
               </button>
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
       <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between">
          <div>
             <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Results Section Management</h2>
             <p className="text-gray-400 font-bold uppercase text-[11px] tracking-[0.2em] mt-1">Upload and manage shortlisted candidate lists for MP postal divisions.</p>
          </div>
          <div className="flex gap-4">
             <div className="bg-blue-50 text-blue-600 px-5 py-2.5 rounded-2xl border border-blue-100 flex items-center gap-3 font-bold text-xs">
                <Users size={18} /> {results.length} Active Lists
             </div>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {MADHYA_PRADESH_DIVISIONS.map(div => {
             const result = results.find(r => r.division === div);
             return (
                <div key={div} className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-red-200 transition-all group flex flex-col justify-between">
                   <div className="space-y-4">
                      <div className="flex justify-between items-start">
                         <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-colors ${result ? 'bg-green-50 border-green-100 text-green-600' : 'bg-gray-50 border-gray-100 text-gray-300'}`}>
                            <FileText size={20} strokeWidth={2.5} />
                         </div>
                         {result && (
                            <span className="text-[9px] font-black bg-green-500 text-white px-2 py-0.5 rounded-full uppercase tracking-tighter">Uploaded</span>
                         )}
                      </div>
                      <div>
                         <h3 className="text-lg font-black text-gray-900 leading-none group-hover:text-red-600 transition-colors">{div}</h3>
                         <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Madhya Pradesh Circle</p>
                      </div>
                      {result ? (
                         <div className="space-y-2 pt-2">
                            <div className="flex justify-between text-[10px] font-bold">
                               <span className="text-gray-400 uppercase">Candidates:</span>
                               <span className="text-gray-900">{result.candidates.length}</span>
                            </div>
                            <div className="flex justify-between text-[10px] font-bold">
                               <span className="text-gray-400 uppercase">Updated:</span>
                               <span className="text-gray-900">{format(new Date(result.updatedAt), 'dd.MM.yy')}</span>
                            </div>
                         </div>
                      ) : (
                         <div className="pt-4 pb-2">
                            <p className="text-[10px] font-black text-gray-300 uppercase italic">No list uploaded yet</p>
                         </div>
                      )}
                   </div>
                   <div className="pt-6 flex gap-2">
                      <button 
                        onClick={() => handleCreateNew(div)}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${result ? 'bg-gray-50 text-gray-600 hover:bg-gray-100' : 'bg-[#b91c1c] text-white shadow-lg shadow-red-900/20 hover:scale-105 active:scale-95'}`}
                      >
                         {result ? 'Edit List' : 'Upload List'}
                      </button>
                      {result && (
                         <button 
                           onClick={() => handleDelete(result.id)}
                           className="w-12 h-12 flex items-center justify-center bg-gray-50 text-gray-300 hover:bg-red-50 hover:text-red-500 transition-all rounded-xl border border-gray-100"
                         >
                            <Trash2 size={18} />
                         </button>
                      )}
                   </div>
                </div>
             );
          })}
       </div>
    </div>
  );
}

function SidebarItem({ active, label, icon: Icon, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-xl text-[11px] font-bold transition-all group ${
        active 
          ? 'bg-[#b91c1c] text-white shadow-sm' 
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
      }`}
    >
      <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'} />
      <span className="uppercase tracking-tight">{label}</span>
      {active && <ChevronRight size={14} className="ml-auto opacity-50" />}
    </button>
  );
}

function AdminSidebarExpandableItem({ active, label, icon: Icon, children }: any) {
   const [isOpen, setIsOpen] = useState(active);

   return (
      <div className="flex flex-col">
         <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`w-full flex items-center gap-3.5 px-5 py-4 rounded-xl text-[11px] font-bold transition-all group ${
               active 
                  ? 'bg-[#b91c1c] text-white shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
         >
            <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-white' : 'text-gray-400 group-hover:text-gray-600'} />
            <span className="uppercase tracking-tight">{label}</span>
            <ChevronDown size={14} className={`ml-auto transition-transform ${isOpen ? 'rotate-180' : ''} ${active ? 'text-white/50' : 'text-gray-300'}`} />
         </button>
         <AnimatePresence>
            {isOpen && (
               <motion.div 
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: 'auto', opacity: 1 }}
                 exit={{ height: 0, opacity: 0 }}
                 className="overflow-hidden"
               >
                  <div className="pl-6 space-y-1 mt-1 pb-4">
                     {children}
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
}

function AdminSidebarSubItem({ label, children, defaultOpen }: any) {
   const [isOpen, setIsOpen] = useState(defaultOpen || false);

   return (
      <div className="flex flex-col">
         <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between py-2 pr-4 text-[10px] text-gray-500 hover:text-[#b91c1c] transition-colors w-full cursor-pointer"
         >
            <div className="flex items-center gap-2">
               <ChevronRight size={10} className={`text-gray-300 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
               <span className="font-black tracking-tight">{label}</span>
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

function AdminSidebarDivisionItem({ label, hasResult, onClick }: any) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between py-1.5 pr-4 text-[10px] text-gray-500 hover:text-[#b91c1c] cursor-pointer transition-all group"
      >
         <div className="flex items-center gap-2">
            <ChevronRight size={10} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
            <span className="font-black tracking-tight">{label}</span>
         </div>
         <ChevronDown size={9} className={`text-gray-400 opacity-0 group-hover:opacity-100 transition-all ${isOpen ? 'rotate-180' : ''}`} />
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
              onClick={onClick}
              className="w-full text-left flex items-center gap-2 py-1.5 pl-4 pr-2 text-[9px] text-[#b91c1c] hover:bg-red-50 transition-colors font-black border-l-2 border-[#b91c1c] ml-1.5 mb-1"
            >
               <span>{hasResult ? 'Update Candidate List' : 'Upload Candidate List'}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({ label, value, icon: Icon, color, subLabel }: any) {
  const colors: any = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    red: 'bg-red-50 text-red-600 border-red-100',
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
  };

  return (
    <div className="bg-white p-7 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-7 group hover:shadow-md hover:border-gray-200 transition-all duration-300">
       <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border transition-transform duration-300 group-hover:scale-105 ${colors[color]}`}>
          <Icon size={24} strokeWidth={2.5} />
       </div>
       <div className="space-y-0.5">
          <div className="flex items-baseline gap-3">
             <span className="text-3xl font-black text-slate-800 tracking-tighter tabular-nums">{value}</span>
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</p>
          {subLabel && <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight opacity-70">{subLabel}</p>}
       </div>
    </div>
  );
}

// Keep the rest of the existing components but hidden for now in this layout

// --- Internal Components ---

function AdminSidebarLink({ active, icon: Icon, label, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ${
        active 
          ? 'bg-[#D41B2C] text-white shadow-lg shadow-red-900/50' 
          : 'text-slate-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <Icon size={20} strokeWidth={2.5} /> <span className="uppercase tracking-widest text-xs">{label}</span>
    </button>
  );
}

function AdminDashboard({ stats }: { stats: { candidates: Candidate[], vacancies: Vacancy[] }}) {
  const pending = stats.candidates.filter(c => c.status === 'Pending').length;
  const approved = stats.candidates.filter(c => c.status === 'Approved').length;
  const rejected = stats.candidates.filter(c => c.status === 'Rejected').length;

  return (
    <div className="space-y-10 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatBox value={stats.candidates.length} label="Total Registrations" color="text-indigo-600" />
          <StatBox value={pending} label="Pending Review" color="text-orange-600" />
          <StatBox value={approved} label="Total Approved" color="text-green-600" />
          <StatBox value={rejected} label="Total Rejected" color="text-red-600" />
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
             <h3 className="font-black text-gray-800 uppercase tracking-tight mb-6">Recent Activity</h3>
             <div className="space-y-6">
                {stats.candidates.slice(-5).reverse().map(c => (
                  <div key={c.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-black">
                           {c.name[0]}
                        </div>
                        <div>
                           <p className="font-bold text-gray-800">{c.name}</p>
                           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Reg ID: {c.registrationNumber}</p>
                        </div>
                     </div>
                     <span className="text-[10px] font-black bg-white px-3 py-1 rounded-full text-gray-400 border border-gray-200">
                        {c.registrationDate}
                     </span>
                  </div>
                ))}
             </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
             <h3 className="font-black text-gray-800 uppercase tracking-tight mb-6">Vacancy Status</h3>
             <div className="space-y-8">
                <div className="text-center p-8 border-2 border-dashed border-gray-100 rounded-3xl">
                   <Building2 size={48} className="mx-auto text-gray-200 mb-4" />
                   <p className="text-4xl font-black text-gray-800">{stats.vacancies.filter(v => v.isVacant).length}</p>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Active Vacancies</p>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="text-gray-400">Total Allotted</span>
                      <span className="text-gray-800">{stats.vacancies.length}</span>
                   </div>
                   <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#D41B2C] h-full" style={{width: '65%'}} />
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
}

function StatBox({ value, label, color }: any) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group hover:shadow-lg transition-all">
       <div className={`text-5xl font-black mb-2 ${color} tracking-tighter`}>{value}</div>
       <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{label}</div>
    </div>
  );
}

// --- REGISTRATION FORM ---
// --- SUPPLEMENTARY REGISTRATION FORM ---
function SupplementaryRegistration({ onSave }: { onSave: () => void }) {
  const [method, setMethod] = useState<'series' | 'manual'>('series');
  const [formData, setFormData] = useState<any>({
    registrationNumber: 'Not set yet',
    name: '',
    fatherName: '',
    mobile: '',
    aadhaar: '',
    email: '',
    dob: '',
    category: '',
    gender: 'Male',
    isPH: false,
    canRideBicycle: 'Yes',
    isEmployed: 'No',
    isNocAvailable: 'No',
    presentAddress: { doorNo: '', village: '', panchayat: '', pincode: '' },
    permanentAddress: { doorNo: '', village: '', panchayat: '', pincode: '' },
    isSameAddress: false,
    academic: {
      passingYear: '',
      boardName: '',
      resultType: 'Percentage',
      remarks: '',
      marks: { maths: '', hindi: '', english: '', science: '', social: '', percentage: '' }
    },
    postPreference: '',
    verificationDivision: '',
    declarations: Array(9).fill(false),
    registrationDate: format(new Date(), 'yyyy-MM-dd')
  });

  const [photo, setPhoto] = useState<string | null>(null);
  const [sign, setSign] = useState<string | null>(null);

  const handleSave = async () => {
    if (!formData.email) {
      alert("Email is required for candidate login.");
      return;
    }
    if (!formData.declarations.every((d: boolean) => d)) {
      alert("Please accept all declarations before saving.");
      return;
    }
    try {
      const result = await api.createCandidate({ 
        ...formData, 
        registrationNumber: formData.registrationNumber === 'Not set yet' ? `GDS${Math.floor(10000000 + Math.random() * 90000000)}` : formData.registrationNumber,
        photo: photo || undefined, 
        signature: sign || undefined 
      });
      alert(`Candidate Registered Successfully!\n\nLogin Email: ${result.email}\nDefault Password: Dop@481666\nRegistration No: ${result.registrationNumber}`);
      onSave();
    } catch (err) {
      alert("Failed to save supplementary application.");
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Supplementary Registration</h2>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Select a registration series, fill in all details, and save the supplementary application.</p>
      </div>

      {/* REGISTRATION NUMBER SELECTION */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm p-10">
         <div className="space-y-6">
            <div className="flex items-center gap-3">
               <FileText size={18} className="text-orange-500" strokeWidth={2.5} />
               <h3 className="text-[12px] font-black text-gray-800 uppercase tracking-widest">REGISTRATION NUMBER</h3>
            </div>
            
            <div className="flex gap-4">
               <button 
                 onClick={() => setMethod('series')}
                 className={`px-8 py-2.5 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all border ${method === 'series' ? 'bg-orange-50 border-orange-200 text-orange-700 shadow-sm' : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'}`}
               >
                  Select from Series
               </button>
               <button 
                 onClick={() => setMethod('manual')}
                 className={`px-8 py-2.5 rounded-lg text-[11px] font-black uppercase tracking-widest transition-all border ${method === 'manual' ? 'bg-orange-50 border-orange-200 text-orange-700 shadow-sm' : 'bg-white border-gray-200 text-gray-400 hover:bg-gray-50'}`}
               >
                  Enter Manually
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
               {method === 'series' ? (
                  <FormSelect 
                    label="Select HR Series" 
                    required 
                    options={[
                      'HR05AEDAD97D85', 'HR04AEA77DF55', 'HR65AEAAS34S67', 'HR69AEAGHS84S52',
                      'HR96RFF5H67T4S31', 'HR96LK32T5SN45', 'HR04AEDAD87D84', 'HR04AEDGL87D65',
                      'HR04AEDAD87D93', 'HR04AEDAD87D39', 'HR98RSF7H69T4S21', 'HR97RSF7H69T4S52',
                      'HR99RSF7H69T4S86', 'HR56RFF7H69T4S09', 'HR98RFF7H69T4S32', 'HR99RCF7H54T05',
                      'HR99EDG5V78P91'
                    ]} 
                    value={formData.registrationNumber} 
                    onChange={(v: string) => setFormData({...formData, registrationNumber: v})} 
                  />
               ) : (
                  <FormField 
                    label="Manual Registration Number" 
                    required 
                    placeholder="Enter Reg. No. manually..."
                    value={formData.registrationNumber === 'Not set yet' ? '' : formData.registrationNumber} 
                    onChange={(v: string) => setFormData({...formData, registrationNumber: v})} 
                  />
               )}

               {formData.registrationNumber !== 'Not set yet' && formData.registrationNumber !== '' && (
                  <div className="flex items-center gap-4 bg-orange-50 border border-orange-100 px-6 py-4 rounded-2xl animate-in zoom-in-95 duration-300">
                     <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Selected Reg. No.:</span>
                     <span className="bg-[#FEF3C7] text-[#92400E] px-4 py-1.5 rounded-lg text-xs font-black tracking-tight border border-[#FDE68A] uppercase">
                        {formData.registrationNumber}
                     </span>
                  </div>
               )}
            </div>
         </div>
      </div>

      {/* PERSONAL DETAILS */}
      <FormContainer title="PERSONAL DETAILS" icon={Users}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="space-y-2">
             <FormField label="Registration Number" required value={formData.registrationNumber} disabled />
           </div>
           <FormField label="Name" required value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} />
           <FormField label="Father's / Mother's Name" required value={formData.fatherName} onChange={(v: string) => setFormData({...formData, fatherName: v})} />
           
           <FormField label="Mobile Number" required value={formData.mobile} onChange={(v: string) => setFormData({...formData, mobile: v})} />
           <FormField label="Aadhaar Number" value={formData.aadhaar} onChange={(v: string) => setFormData({...formData, aadhaar: v})} />
           <FormField label="Email ID" value={formData.email} onChange={(v: string) => setFormData({...formData, email: v})} />
           
           <FormField label="Date of Birth" required type="date" value={formData.dob} onChange={(v: string) => setFormData({...formData, dob: v})} />
           <FormField label="Registration Date" required type="date" value={formData.registrationDate} onChange={(v: string) => setFormData({...formData, registrationDate: v})} />
           <FormSelect label="Category" required options={['UR', 'OBC', 'SC', 'ST', 'EWS']} value={formData.category} onChange={(v: string) => setFormData({...formData, category: v})} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-6">
           <RadioGroup label="Gender" required options={['Male', 'Female', 'Other']} value={formData.gender} onChange={(v: string) => setFormData({...formData, gender: v})} />
           <div className="flex items-center gap-3 pt-6">
              <input type="checkbox" checked={formData.isPH} onChange={(e) => setFormData({...formData, isPH: e.target.checked})} className="w-5 h-5 rounded border-gray-300 text-red-600 focus:ring-red-500" />
              <span className="text-[11px] font-black text-gray-600 uppercase tracking-tight">Physically Handicapped (PH)</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 border-t border-gray-50 pt-8">
           <RadioGroup label="Can you ride a bicycle?" required options={['Yes', 'No']} value={formData.canRideBicycle} onChange={(v: string) => setFormData({...formData, canRideBicycle: v})} />
           <RadioGroup label="Whether Employed?" options={['Yes', 'No']} value={formData.isEmployed} onChange={(v: string) => setFormData({...formData, isEmployed: v})} />
           <RadioGroup label="Employer NOC Available?" options={['Yes', 'No']} value={formData.isNocAvailable} onChange={(v: string) => setFormData({...formData, isNocAvailable: v})} />
        </div>
      </FormContainer>

      {/* PHOTO & SIGNATURE */}
      <FormContainer title="PHOTO & SIGNATURE UPLOAD" icon={Upload}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Passport Photograph <span className="text-red-500">*</span></label>
             <div className="flex gap-6 items-start">
                <div className="w-32 h-40 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                   {photo ? <img src={photo} className="w-full h-full object-cover" /> : <div className="text-[8px] font-bold text-gray-300 text-center uppercase px-4">Click to upload</div>}
                </div>
                <div className="space-y-4 pt-2">
                   <FileUploadBtn onUpload={setPhoto} label="Choose Photo" />
                   <p className="text-[9px] font-bold text-gray-400 uppercase leading-relaxed">JPG/PNG, max 2MB. Recent passport size.</p>
                </div>
             </div>
          </div>
          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Signature (Upload Image) <span className="text-red-500">*</span></label>
             <div className="flex gap-6 items-start">
                <div className="w-48 h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                   {sign ? <img src={sign} className="w-full h-full object-cover" /> : <div className="text-[8px] font-bold text-gray-300 text-center uppercase px-4">Signature preview</div>}
                </div>
                <div className="space-y-4 pt-2">
                   <FileUploadBtn onUpload={setSign} label="Upload Signature" />
                   <p className="text-[9px] font-bold text-gray-400 uppercase leading-relaxed">Upload a clear image of your signature (JPG/PNG only)</p>
                </div>
             </div>
          </div>
        </div>
      </FormContainer>

      {/* ADDRESS DETAILS */}
      <FormContainer title="ADDRESS DETAILS" icon={HomeIcon}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <h4 className="text-[12px] font-black text-blue-600 uppercase tracking-widest mb-4">Present Address</h4>
            <FormField label="Door No. / Street" required value={formData.presentAddress.doorNo} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, doorNo: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
            <FormField label="Village / City" value={formData.presentAddress.village} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, village: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
            <FormField label="Panchayat / District" value={formData.presentAddress.panchayat} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, panchayat: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
            <FormField label="Pin Code" value={formData.presentAddress.pincode} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, pincode: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
          </div>
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-[12px] font-black text-blue-600 uppercase tracking-widest">Permanent Address</h4>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={formData.isSameAddress} onChange={(e) => setFormData({...formData, isSameAddress: e.target.checked, permanentAddress: e.target.checked ? {...formData.presentAddress} : { doorNo: '', village: '', panchayat: '', pincode: '' }})} className="w-4 h-4 rounded border-gray-300 text-red-600" />
                <span className="text-[9px] font-black text-gray-400 uppercase">Same as Present</span>
              </div>
            </div>
            <FormField label="Door No. / Street" disabled={formData.isSameAddress} value={formData.permanentAddress.doorNo} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, doorNo: v}})} />
            <FormField label="Village / City" disabled={formData.isSameAddress} value={formData.permanentAddress.village} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, village: v}})} />
            <FormField label="Panchayat / District" disabled={formData.isSameAddress} value={formData.permanentAddress.panchayat} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, panchayat: v}})} />
            <FormField label="Pin Code" disabled={formData.isSameAddress} value={formData.permanentAddress.pincode} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, pincode: v}})} />
          </div>
        </div>
      </FormContainer>

      {/* ACADEMIC DETAILS */}
      <FormContainer title="ACADEMIC DETAILS (10TH STANDARD)" icon={BarChart3}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <FormField label="State & Year of Passing" value={formData.academic.passingYear} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, passingYear: v}})} />
            <FormSelect label="Board Name" options={['MP Board', 'CBSE', 'ICSE']} value={formData.academic.boardName} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, boardName: v}})} />
            <RadioGroup label="Result Type" required options={['Percentage', 'CGPA', 'Grade/Point']} value={formData.academic.resultType} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, resultType: v}})} />
            <FormField label="Board Remarks" value={formData.academic.remarks} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, remarks: v}})} />
         </div>
         {/* Marks table... (reusing logic from RegisterForm) */}
      </FormContainer>

      {/* FINAL ACTIONS */}
      <FormContainer title="DECLARATIONS" icon={CheckCircle2}>
         <div className="space-y-4">
            {[1,2,3,4,5,6,7,8,9].map((n, i) => (
              <label key={n} className="flex gap-4 group cursor-pointer">
                 <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-red-600 focus:ring-red-500 mt-0.5" onChange={(e) => {
                    const newDecs = [...formData.declarations];
                    newDecs[i] = e.target.checked;
                    setFormData({...formData, declarations: newDecs});
                 }} />
                 <span className="text-[12px] font-bold text-gray-600 leading-tight">
                    <span className="font-black text-gray-900 inline-block w-6">{n}.</span> I hereby declare all information is true...
                 </span>
              </label>
            ))}
         </div>
      </FormContainer>

      <div className="flex justify-end items-center gap-6 mt-12 bg-gray-50/50 p-10 rounded-3xl border border-gray-100">
         <button onClick={handleSave} className="bg-[#b91c1c] text-white px-12 py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-3">
            <Save size={20} strokeWidth={2.5} /> Save Application
         </button>
         <button className="bg-gray-200 text-gray-400 px-12 py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-3 cursor-not-allowed">
            <Printer size={20} strokeWidth={2.5} /> Print Application
         </button>
      </div>
    </div>
  );
}

function RegisterForm({ onSave }: { onSave: () => void }) {
  const [formData, setFormData] = useState<any>({
    registrationNumber: `GDS${Math.floor(10000000 + Math.random() * 90000000)}`,
    name: '',
    fatherName: '',
    mobile: '',
    aadhaar: '',
    email: '',
    dob: '',
    category: '',
    gender: 'Male',
    isPH: false,
    canRideBicycle: 'Yes',
    isEmployed: 'No',
    isNocAvailable: 'No',
    presentAddress: { doorNo: '', village: '', panchayat: '', pincode: '' },
    permanentAddress: { doorNo: '', village: '', panchayat: '', pincode: '' },
    isSameAddress: false,
    academic: {
      passingYear: '',
      boardName: '',
      resultType: 'Percentage',
      remarks: '',
      marks: {
        maths: '',
        hindi: '',
        english: '',
        science: '',
        social: '',
        percentage: ''
      }
    },
    postPreference: '',
    verificationDivision: '',
    declarations: Array(9).fill(false),
    registrationDate: format(new Date(), 'yyyy-MM-dd')
  });

  const [photo, setPhoto] = useState<string | null>(null);
  const [sign, setSign] = useState<string | null>(null);

  const handleSave = async () => {
    if (!formData.email) {
      alert("Email is required for candidate login.");
      return;
    }
    if (!formData.declarations.every((d: boolean) => d)) {
      alert("Please accept all declarations before saving.");
      return;
    }
    try {
      const result = await api.createCandidate({ 
        ...formData, 
        photo: photo || undefined, 
        signature: sign || undefined 
      });
      alert(`Candidate Registered Successfully!\n\nLogin Email: ${result.email}\nDefault Password: Dop@481666\nRegistration No: ${result.registrationNumber}`);
      onSave();
    } catch (err) {
      alert("Failed to register candidate. Please try again.");
    }
  };

  const syncAddress = (checked: boolean) => {
    setFormData({
      ...formData,
      isSameAddress: checked,
      permanentAddress: checked ? { ...formData.presentAddress } : { doorNo: '', village: '', panchayat: '', pincode: '' }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Register New Candidate</h2>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Fill in all details below and click Save to register the candidate.</p>
      </div>

      {/* PERSONAL DETAILS */}
      <FormContainer title="PERSONAL DETAILS" icon={Users}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="space-y-2">
             <FormField label="Registration Number" required value={formData.registrationNumber} disabled />
             <p className="text-[9px] font-black text-gray-400 uppercase text-right">0/20 characters</p>
           </div>
           <FormField label="Name" required placeholder="Full name as per documents" value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} />
           <FormField label="Father's / Mother's Name" required value={formData.fatherName} onChange={(v: string) => setFormData({...formData, fatherName: v})} />
           
           <FormField label="Mobile Number" required placeholder="10-digit mobile" value={formData.mobile} onChange={(v: string) => setFormData({...formData, mobile: v})} />
           <FormField label="Aadhaar Number" placeholder="12-digit Aadhaar" value={formData.aadhaar} onChange={(v: string) => setFormData({...formData, aadhaar: v})} />
           <FormField label="Email ID" placeholder="candidate@email.com" value={formData.email} onChange={(v: string) => setFormData({...formData, email: v})} />
           
           <FormField label="Date of Birth" required type="date" value={formData.dob} onChange={(v: string) => setFormData({...formData, dob: v})} />
           <FormField label="Registration Date" required type="date" value={formData.registrationDate} onChange={(v: string) => setFormData({...formData, registrationDate: v})} />
           <FormSelect label="Category" required options={['UR', 'OBC', 'SC', 'ST', 'EWS']} value={formData.category} onChange={(v: string) => setFormData({...formData, category: v})} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-6">
           <RadioGroup 
             label="Gender" 
             required 
             options={['Male', 'Female', 'Other']} 
             value={formData.gender} 
             onChange={(v: string) => setFormData({...formData, gender: v})} 
           />
           <div className="flex items-center gap-3 pt-6">
              <input 
                type="checkbox" 
                checked={formData.isPH} 
                onChange={(e) => setFormData({...formData, isPH: e.target.checked})}
                className="w-5 h-5 rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span className="text-[11px] font-black text-gray-600 uppercase tracking-tight">Physically Handicapped (PH)</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 border-t border-gray-50 pt-8">
           <RadioGroup 
             label="Can you ride a bicycle?" 
             required 
             options={['Yes', 'No']} 
             value={formData.canRideBicycle} 
             onChange={(v: string) => setFormData({...formData, canRideBicycle: v})} 
           />
           <RadioGroup 
             label="Whether Employed?" 
             options={['Yes', 'No']} 
             value={formData.isEmployed} 
             onChange={(v: string) => setFormData({...formData, isEmployed: v})} 
           />
           <RadioGroup 
             label="Employer NOC Available?" 
             options={['Yes', 'No']} 
             value={formData.isNocAvailable} 
             onChange={(v: string) => setFormData({...formData, isNocAvailable: v})} 
           />
        </div>
      </FormContainer>

      {/* PHOTO & SIGNATURE */}
      <FormContainer title="PHOTO & SIGNATURE UPLOAD" icon={Upload}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Passport Photograph <span className="text-red-500">*</span></label>
             <div className="flex gap-6 items-start">
                <div className="w-32 h-40 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                   {photo ? <img src={photo} className="w-full h-full object-cover" /> : <div className="text-[8px] font-bold text-gray-300 text-center uppercase px-4">Click to upload</div>}
                </div>
                <div className="space-y-4 pt-2">
                   <FileUploadBtn onUpload={setPhoto} label="Choose Photo" />
                   <p className="text-[9px] font-bold text-gray-400 uppercase leading-relaxed">JPG/PNG, max 2MB. Recent passport size.</p>
                </div>
             </div>
          </div>
          <div className="space-y-4">
             <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Signature (Upload Image) <span className="text-red-500">*</span></label>
             <div className="flex gap-6 items-start">
                <div className="w-48 h-20 bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                   {sign ? <img src={sign} className="w-full h-full object-cover" /> : <div className="text-[8px] font-bold text-gray-300 text-center uppercase px-4">Signature preview</div>}
                </div>
                <div className="space-y-4 pt-2">
                   <FileUploadBtn onUpload={setSign} label="Upload Signature" />
                   <p className="text-[9px] font-bold text-gray-400 uppercase leading-relaxed">Upload a clear image of your signature (JPG/PNG only)</p>
                </div>
             </div>
          </div>
        </div>
      </FormContainer>

      {/* ADDRESS DETAILS */}
      <FormContainer title="ADDRESS DETAILS" icon={HomeIcon}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <h4 className="text-[12px] font-black text-blue-600 uppercase tracking-widest mb-4">Present Address</h4>
            <FormField label="Door No. / Street" required value={formData.presentAddress.doorNo} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, doorNo: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
            <FormField label="Village / City" value={formData.presentAddress.village} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, village: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
            <FormField label="Panchayat / District" value={formData.presentAddress.panchayat} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, panchayat: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
            <FormField label="Pin Code" placeholder="6-digit PIN" value={formData.presentAddress.pincode} onChange={(v: string) => {
              const newAddr = {...formData.presentAddress, pincode: v};
              setFormData({...formData, presentAddress: newAddr, permanentAddress: formData.isSameAddress ? newAddr : formData.permanentAddress});
            }} />
          </div>
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-[12px] font-black text-blue-600 uppercase tracking-widest">Permanent Address</h4>
              <div className="flex items-center gap-2">
                <input type="checkbox" checked={formData.isSameAddress} onChange={(e) => syncAddress(e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-red-600" />
                <span className="text-[9px] font-black text-gray-400 uppercase">Same as Present</span>
              </div>
            </div>
            <FormField label="Door No. / Street" disabled={formData.isSameAddress} value={formData.permanentAddress.doorNo} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, doorNo: v}})} />
            <FormField label="Village / City" disabled={formData.isSameAddress} value={formData.permanentAddress.village} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, village: v}})} />
            <FormField label="Panchayat / District" disabled={formData.isSameAddress} value={formData.permanentAddress.panchayat} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, panchayat: v}})} />
            <FormField label="Pin Code" disabled={formData.isSameAddress} value={formData.permanentAddress.pincode} onChange={(v: string) => setFormData({...formData, permanentAddress: {...formData.permanentAddress, pincode: v}})} />
          </div>
        </div>
      </FormContainer>

      {/* ACADEMIC DETAILS */}
      <FormContainer title="ACADEMIC DETAILS (10TH STANDARD)" icon={BarChart3}>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <FormField label="State & Year of Passing" placeholder="e.g. Madhya Pradesh, 2022" value={formData.academic.passingYear} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, passingYear: v}})} />
            <FormSelect label="Board Name" options={['MP Board', 'CBSE', 'ICSE', 'Other']} value={formData.academic.boardName} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, boardName: v}})} />
            <RadioGroup label="Result Type" required options={['Percentage', 'CGPA', 'Grade/Point']} value={formData.academic.resultType} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, resultType: v}})} />
            <FormField label="Board Remarks" placeholder="Pass / Distinction / etc." value={formData.academic.remarks} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, remarks: v}})} />
         </div>

         <div className="bg-gray-50/50 rounded-2xl border border-gray-100 overflow-hidden">
            <table className="w-full text-left">
               <thead>
                  <tr className="bg-gray-100/50 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                     <th className="px-6 py-4">SUBJECT</th>
                     <th className="px-6 py-4">MARKS / GRADES / POINTS</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {['Mathematics', 'Hindi', 'English', 'Science', 'Social Science'].map((sub) => (
                    <tr key={sub}>
                       <td className="px-6 py-4 text-[11px] font-bold text-gray-700">{sub}</td>
                       <td className="px-6 py-3">
                          <input 
                            type="text" 
                            className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 text-xs font-bold focus:border-red-500 outline-none" 
                            placeholder="Enter marks"
                          />
                       </td>
                    </tr>
                  ))}
                  <tr className="bg-white">
                     <td className="px-6 py-4 text-[11px] font-black text-blue-600 uppercase">Percentage Obtained</td>
                     <td className="px-6 py-3">
                        <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-xs font-black text-gray-800" placeholder="e.g. 85.50" />
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </FormContainer>

      {/* POST PREFERENCES */}
      <FormContainer title="POST PREFERENCES" icon={MapPin}>
        <div className="space-y-6">
           <FormSelect label="Select MP Division" required options={['', 'Jabalpur', 'Sagar', 'Bhopal', 'Indore', 'Gwalior', 'Rewa']} value={formData.postPreference} onChange={(v: string) => setFormData({...formData, postPreference: v})} />
           <div className="bg-gray-50 border-2 border-dashed border-gray-100 rounded-3xl py-12 flex items-center justify-center text-center">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-10 leading-loose">
                 No preferences added yet. Select a division and branch office above.
              </p>
           </div>
        </div>
      </FormContainer>

      {/* DOCUMENT VERIFICATION */}
      <FormContainer title="DIVISION FOR DOCUMENT VERIFICATION" icon={Building2}>
         <FormSelect label="Select Division" required options={['', 'Jabalpur', 'Sagar', 'Bhopal', 'Indore']} value={formData.verificationDivision} onChange={(v: string) => setFormData({...formData, verificationDivision: v})} />
      </FormContainer>

      {/* DOCUMENT UPLOADS */}
      <FormContainer title="DOCUMENT UPLOADS" icon={Upload}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <DocUploadBox label="10th Marks Memo" required />
           <DocUploadBox label="Photograph" required />
           <DocUploadBox label="Identity Proof" required />
           <DocUploadBox label="Community Certificate" required />
           <DocUploadBox label="Disability Certificate" optional />
           <DocUploadBox label="EWS Certificate" optional />
        </div>
      </FormContainer>

      {/* DECLARATIONS */}
      <FormContainer title="DECLARATIONS" icon={CheckCircle2}>
         <div className="space-y-4">
            {[
              "I hereby declare that all the information provided in this application is true, correct and complete to the best of my knowledge and belief.",
              "I am aware that in the event of any information being found false or incorrect, my candidature is liable to be cancelled at any stage.",
              "I have read all the instructions and I fulfil all the eligibility conditions as specified in the notification.",
              "I understand that my candidature is provisional and subject to verification of documents at the time of document verification.",
              "I declare that I have not been convicted by any court of law for any criminal offence.",
              "I declare that I am not debarred/disqualified from Government service.",
              "I agree that the selection process will be based on merit as per the marks obtained in 10th standard.",
              "I understand that no TA/DA will be paid for attending the document verification.",
              "I declare that the photograph and signature uploaded by me are genuine and recent."
            ].map((text, i) => (
              <label key={i} className="flex gap-4 group cursor-pointer">
                 <div className="shrink-0 pt-0.5">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 rounded border-gray-300 text-red-600 focus:ring-red-500" 
                      onChange={(e) => {
                        const newDecs = [...formData.declarations];
                        newDecs[i] = e.target.checked;
                        setFormData({...formData, declarations: newDecs});
                      }}
                    />
                 </div>
                 <span className="text-[12px] font-bold text-gray-600 leading-tight group-hover:text-gray-900 transition-colors">
                    <span className="font-black text-gray-900 inline-block w-6">{i + 1}.</span> {text}
                 </span>
              </label>
            ))}
         </div>
      </FormContainer>

      {/* APPLICATION DATE */}
      <FormContainer title="APPLICATION DATE" icon={Calendar}>
         <div className="space-y-4">
            <p className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Application Date & Time</p>
            <div className="bg-gray-100/50 border border-gray-100 rounded-xl px-6 py-4 text-xs font-black text-gray-800 tracking-wider">
               {formData.registrationDate}
            </div>
         </div>
      </FormContainer>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end items-center gap-6 mt-12 bg-gray-50/50 p-10 rounded-3xl border border-gray-100">
         <button 
           onClick={handleSave}
           className="bg-[#b91c1c] text-white px-12 py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:shadow-red-500/20 shadow-red-900/10 hover:brightness-110 transition-all flex items-center gap-3"
         >
            <Save size={20} strokeWidth={2.5} /> Save Application
         </button>
         <button className="bg-gray-200 text-gray-400 px-12 py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center gap-3 cursor-not-allowed">
            <Printer size={20} strokeWidth={2.5} /> Print Application
         </button>
      </div>
    </div>
  );
}

// --- HELPER COMPONENTS MATCHING YOUR UI ---

function FormContainer({ title, icon: Icon, children }: any) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm transition-all hover:shadow-md">
       <div className="bg-[#b91c1c] px-6 py-3.5 flex items-center gap-3 shadow-inner">
          <Icon size={18} className="text-white" strokeWidth={2.5} />
          <h3 className="text-[12px] font-black text-white uppercase tracking-widest">{title}</h3>
       </div>
       <div className="p-10">
          {children}
       </div>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder, disabled, type = "text", required }: any) {
  return (
    <div className="space-y-2">
       <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest ml-1">
          {label} {required && <span className="text-red-500">*</span>}
       </label>
       <input 
         type={type}
         disabled={disabled}
         placeholder={placeholder}
         value={value}
         onChange={(e) => onChange?.(e.target.value)}
         className={`w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-xs font-bold text-gray-800 outline-none focus:border-red-500 transition-all ${disabled ? 'bg-gray-50/50 cursor-not-allowed text-gray-400' : ''}`}
       />
    </div>
  );
}

function FormSelect({ label, options, value, onChange, required }: any) {
  return (
    <div className="space-y-2">
       <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest ml-1">
          {label} {required && <span className="text-red-500">*</span>}
       </label>
       <select 
         value={value}
         onChange={(e) => onChange?.(e.target.value)}
         className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-xs font-bold text-gray-800 outline-none focus:border-red-500 transition-all appearance-none"
       >
          <option value="">-- Select {label} --</option>
          {options.map((opt: string) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
       </select>
    </div>
  );
}

function RadioGroup({ label, options, value, onChange, required }: any) {
  return (
    <div className="space-y-4">
       <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest ml-1">
          {label} {required && <span className="text-red-500">*</span>}
       </label>
       <div className="flex flex-wrap gap-8 items-center pt-1">
          {options.map((opt: string) => (
            <label key={opt} className="flex items-center gap-3 cursor-pointer group">
               <input 
                 type="radio" 
                 name={label} 
                 checked={value === opt} 
                 onChange={() => onChange(opt)}
                 className="w-5 h-5 border-gray-300 text-red-600 focus:ring-red-500" 
               />
               <span className="text-[11px] font-black text-gray-500 uppercase tracking-tight group-hover:text-gray-900 transition-colors">
                  {opt}
               </span>
            </label>
          ))}
       </div>
    </div>
  );
}

function FileUploadBtn({ onUpload, label }: any) {
  const handleChange = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => onUpload(reader.result);
      reader.readAsDataURL(file);
    }
  };
  return (
    <div className="relative inline-block overflow-hidden">
       <button className="bg-yellow-50 text-yellow-700 px-6 py-2 rounded border border-yellow-200 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-yellow-100 transition-all">
          <Upload size={14} /> {label}
       </button>
       <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleChange} />
    </div>
  );
}

function DocUploadBox({ label, required, optional }: any) {
  return (
    <div className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 space-y-4 shadow-sm hover:border-blue-200 transition-colors">
       <div className="space-y-1">
          <p className="text-[11px] font-black text-gray-800 uppercase tracking-widest leading-tight">
             {label} {required && <span className="text-red-500">*</span>}
             {optional && <span className="text-gray-400 font-bold ml-1">(Optional)</span>}
          </p>
          <p className="text-[9px] font-bold text-gray-400 uppercase">PDF / JPG / PNG — max 2MB</p>
       </div>
       <div className="relative overflow-hidden group">
          <button className="w-full bg-white border border-gray-200 py-3 rounded-xl shadow-sm text-red-600 text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-red-50 hover:border-red-200 transition-all">
             <Upload size={16} /> Upload File
          </button>
          <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
       </div>
    </div>
  );
}


// --- MANAGEMENT TABLE ---
function CandidateTable({ candidates, onUpdate }: { candidates: Candidate[], onUpdate: () => void }) {
  const [searchCircle, setSearchCircle] = useState('');
  const [searchDivision, setSearchDivision] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [modalTab, setModalTab] = useState<'info' | 'docs' | 'form'>('info');

  const filtered = candidates.filter(c => {
    const matchesCircle = !searchCircle || (c.tenthPassedState || '').toLowerCase().includes(searchCircle.toLowerCase());
    const matchesDivision = !searchDivision || (c.verificationDivision || '').toLowerCase().includes(searchDivision.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesCircle && matchesDivision && matchesStatus;
  });

  const handleAction = async (id: string, status: string) => {
    await api.updateCandidate(id, { status: status as any });
    onUpdate();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <Users size={28} className="text-[#3b82f6]" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Candidate Management</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Review and manage all candidate applications.</p>
       </div>

       {/* FILTERS */}
       <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">FILTERS</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="relative group">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                   type="text"
                   placeholder="Filter by Circle"
                   value={searchCircle}
                   onChange={(e) => setSearchCircle(e.target.value)}
                   className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-xs font-bold outline-none focus:border-blue-500 transition-all placeholder:text-gray-300"
                />
             </div>
             <div className="relative group">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                   type="text"
                   placeholder="Filter by Division"
                   value={searchDivision}
                   onChange={(e) => setSearchDivision(e.target.value)}
                   className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-xs font-bold outline-none focus:border-blue-500 transition-all placeholder:text-gray-300"
                />
             </div>
             <select 
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
               className="w-full bg-white border border-gray-200 rounded-xl py-3 px-5 text-xs font-bold outline-none focus:border-blue-500 transition-all appearance-none"
             >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
             </select>
          </div>
       </div>

       {/* RESULTS */}
       <div className="bg-white border border-gray-100 rounded-3xl min-h-[500px] flex flex-col shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-center p-20">
               <div className="space-y-4">
                  <div className="w-20 h-20 bg-gray-50 text-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
                     <Users size={40} />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 uppercase tracking-tighter">No candidates found</h4>
                  <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest max-w-xs mx-auto">Register candidates to see them here.</p>
               </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="bg-gray-50/50 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100">
                        <th className="px-8 py-6">Candidate Info</th>
                        <th className="px-8 py-6 text-center">Division</th>
                        <th className="px-8 py-6 text-center">Fee Status</th>
                        <th className="px-8 py-6 text-center">Status</th>
                        <th className="px-8 py-6 text-right">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                     {filtered.map(c => (
                        <tr key={c.id} className="group hover:bg-gray-50/50 transition-all">
                           <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                 <div 
                                    className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center font-black text-gray-500 uppercase overflow-hidden border-2 border-white shadow-sm cursor-pointer"
                                    onClick={() => setSelectedCandidate(c)}
                                 >
                                    {c.photo ? <img src={c.photo} className="w-full h-full object-cover" /> : c.name[0]}
                                 </div>
                                 <div className="cursor-pointer" onClick={() => setSelectedCandidate(c)}>
                                    <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{c.name}</p>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{c.registrationNumber}</p>
                                 </div>
                              </div>
                           </td>
                           <td className="px-8 py-6 text-center">
                              <span className="text-[11px] font-bold text-gray-600 uppercase tracking-wide">{c.verificationDivision || 'N/A'}</span>
                           </td>
                           <td className="px-8 py-6 text-center">
                              <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${c.feeStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                 {c.feeStatus || 'Not Paid'}
                              </span>
                           </td>
                           <td className="px-8 py-6 text-center">
                              <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                                 c.status === 'Approved' ? 'bg-blue-100 text-blue-700' : 
                                 c.status === 'Rejected' ? 'bg-gray-100 text-gray-500' : 
                                 'bg-yellow-100 text-yellow-700'
                              }`}>
                                 {c.status || 'Pending'}
                              </span>
                           </td>
                           <td className="px-8 py-6 text-right">
                              <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button onClick={() => handleAction(c.id, 'Approved')} className="p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all"><Check size={16} /></button>
                                 <button onClick={() => handleAction(c.id, 'Rejected')} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all"><X size={16} /></button>
                                 <button className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:bg-gray-200 transition-all"><Trash2 size={16} /></button>
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          )}
       </div>

       {/* Candidate Details Modal */}
       {selectedCandidate && (
         <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
               <div className="p-8 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                     <div className="w-14 h-14 bg-[#D41B2C] text-white rounded-2xl flex items-center justify-center font-black text-xl">
                        {selectedCandidate.name[0]}
                     </div>
                     <div>
                        <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tighter">{selectedCandidate.name}</h3>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{selectedCandidate.registrationNumber}</p>
                     </div>
                  </div>
                  <button onClick={() => setSelectedCandidate(null)} className="p-2 text-gray-400 hover:text-gray-600 bg-white rounded-full shadow-sm">
                     <X size={24} />
                  </button>
               </div>

               <div className="flex-1 overflow-y-auto p-10">
                  <div className="flex border-b border-gray-100 mb-8 overflow-x-auto">
                     <DetailTab 
                       label="Basic Info" 
                       active={modalTab === 'info'} 
                       onClick={() => setModalTab('info')} 
                     />
                     <DetailTab 
                       label="Documents Uploaded" 
                       active={modalTab === 'docs'} 
                       onClick={() => setModalTab('docs')} 
                     />
                     <DetailTab 
                       label="Application Print" 
                       active={modalTab === 'form'} 
                       onClick={() => setModalTab('form')} 
                     />
                  </div>

                  <div className="animate-fade-in">
                     {modalTab === 'info' && <CandidateInfoView candidate={selectedCandidate as Candidate} onUpdate={onUpdate} />}
                     {modalTab === 'docs' && <DocumentListView candidate={selectedCandidate as Candidate} onUpdate={onUpdate} />}
                     {modalTab === 'form' && <ApplicationFormView candidate={selectedCandidate as Candidate} onUpdate={() => { onUpdate(); setSelectedCandidate(prev => prev ? {...prev} : null); }} />}
                  </div>
               </div>
               
               <div className="p-8 bg-gray-50 border-t border-gray-100 flex justify-end gap-4">
                  <button className="px-8 py-3 rounded-xl font-bold text-gray-400 uppercase text-[10px] tracking-widest hover:bg-white transition-all">Close Entry</button>
                  <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2">
                     <Printer size={16} /> Print Full Application
                  </button>
               </div>
            </div>
         </div>
       )}
    </div>
  );
}

function DetailTab({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`px-8 py-4 font-black text-[10px] uppercase tracking-[0.2em] transition-all border-b-2 ${active ? 'border-[#3b82f6] text-[#3b82f6]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
    >
      {label}
    </button>
  );
}

function CandidateInfoView({ candidate, onUpdate }: { candidate: Candidate, onUpdate?: () => void }) {
  const [editing, setEditing] = useState(false);
  const [info, setInfo] = useState({ ...candidate });

  const handleUpdate = async () => {
    await api.updateCandidate(candidate.id, info);
    setEditing(false);
    if (onUpdate) onUpdate();
    alert("Candidate info updated successfully!");
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
         <button 
           onClick={() => editing ? handleUpdate() : setEditing(true)}
           className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-sm transition-all ${editing ? 'bg-green-600 text-white' : 'bg-blue-50 text-blue-600'}`}
         >
            {editing ? <><Save size={14} /> Save Changes</> : <><Plus size={14} /> Edit Info</>}
         </button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-10">
         <div className="space-y-6">
            <InfoGroup label="Personal Stats">
               <EditableInfoItem label="Father's Name" value={info.fatherName} editing={editing} onChange={(v) => setInfo({...info, fatherName: v})} />
               <EditableInfoItem label="Mother's Name" value={info.motherName} editing={editing} onChange={(v) => setInfo({...info, motherName: v})} />
               <EditableInfoItem label="Community" value={info.community} editing={editing} onChange={(v) => setInfo({...info, community: v})} />
               <EditableInfoItem label="D.O.B" value={info.dob} editing={editing} type="date" onChange={(v) => setInfo({...info, dob: v})} />
               <EditableInfoItem label="Registration Date" value={info.registrationDate} editing={editing} type="date" onChange={(v) => setInfo({...info, registrationDate: v})} />
               <EditableInfoItem label="Approval Date" value={info.approvalDate || ''} editing={editing} type="date" onChange={(v) => setInfo({...info, approvalDate: v})} />
            </InfoGroup>
            <InfoGroup label="Present Address">
               {editing ? (
                 <textarea 
                    className="w-full bg-white border border-gray-200 rounded-xl p-3 text-xs font-bold outline-none focus:border-blue-500"
                    value={info.presentAddress.doorNo}
                    onChange={(e) => setInfo({...info, presentAddress: {...info.presentAddress, doorNo: e.target.value}})}
                 />
               ) : (
                 <p className="text-sm font-bold text-gray-600 italic">
                   {candidate.presentAddress.doorNo}, {candidate.presentAddress.street}, {candidate.presentAddress.village}, {candidate.presentAddress.district}, {candidate.presentAddress.pincode}
                 </p>
               )}
            </InfoGroup>
         </div>
         <div className="space-y-6">
            <InfoGroup label="Educational Record">
               <EditableInfoItem label="Passing State" value={info.tenthPassedState} editing={editing} onChange={(v) => setInfo({...info, tenthPassedState: v})} />
               <EditableInfoItem label="Passing Year" value={info.yearOfPassing} editing={editing} onChange={(v) => setInfo({...info, yearOfPassing: v})} />
               <EditableInfoItem label="Board Type" value={info.board} editing={editing} onChange={(v) => setInfo({...info, board: v})} />
               <EditableInfoItem label="Result Type" value={info.resultType} editing={editing} onChange={(v) => setInfo({...info, resultType: v as any})} />
            </InfoGroup>
            <div className="flex gap-4">
               {candidate.photo && <div className="w-32 h-40 bg-gray-100 rounded-2xl overflow-hidden border-2 border-gray-100"><img src={candidate.photo} className="w-full h-full object-cover" /></div>}
               {candidate.signature && <div className="w-32 h-16 bg-gray-100 rounded-2xl overflow-hidden mt-auto border-2 border-gray-100"><img src={candidate.signature} className="w-full h-full object-cover" /></div>}
            </div>
         </div>
      </div>
    </div>
  );
}

function EditableInfoItem({ label, value, editing, onChange, type = "text" }: { label: string, value: string, editing: boolean, onChange: (v: string) => void, type?: string }) {
  return (
    <div className="flex justify-between items-center py-1">
       <span className="text-gray-400 font-bold text-[11px] uppercase">{label}:</span>
       {editing ? (
         <input 
            type={type}
            className="bg-white border border-gray-200 rounded-lg px-3 py-1 text-xs font-bold outline-none focus:border-blue-500 w-48 transition-all"
            value={value}
            onChange={(e) => onChange(e.target.value)}
         />
       ) : (
         <span className="text-gray-800 font-black text-sm">{value || 'N/A'}</span>
       )}
    </div>
  );
}

function InfoGroup({ label, children }: any) {
  return (
    <div className="space-y-4 bg-gray-50/50 p-6 rounded-3xl border border-gray-100">
       <h4 className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{label}</h4>
       <div className="grid grid-cols-1 gap-2">{children}</div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between text-sm">
       <span className="text-gray-400 font-bold">{label}:</span>
       <span className="text-gray-800 font-black">{value}</span>
    </div>
  );
}

function DocumentListView({ candidate, onUpdate }: { candidate: Candidate, onUpdate: () => void }) {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <UploadButton label="Application Form" value={candidate.applicationFormUrl} onUpload={(url) => api.updateCandidate(candidate.id, { applicationFormUrl: url }).then(onUpdate)} />
        <UploadButton label="Attestation Form" value={candidate.attestationFormUrl} onUpload={(url) => api.updateCandidate(candidate.id, { attestationFormUrl: url }).then(onUpdate)} />
        <UploadButton label="Character Certificate" value={candidate.characterCertUrl} onUpload={(url) => api.updateCandidate(candidate.id, { characterCertUrl: url }).then(onUpdate)} />
        <UploadButton label="Identity Certificate" value={candidate.identityCertUrl} onUpload={(url) => api.updateCandidate(candidate.id, { identityCertUrl: url }).then(onUpdate)} />
        <UploadButton label="Medical Certificate" value={candidate.medicalCertUrl} onUpload={(url) => api.updateCandidate(candidate.id, { medicalCertUrl: url }).then(onUpdate)} />
        <UploadButton label="Fee Slips" value={candidate.feeSlipsUrl} onUpload={(url) => api.updateCandidate(candidate.id, { feeSlipsUrl: url }).then(onUpdate)} />
      </div>

      <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
         <div className="flex justify-between items-center mb-6">
            <h4 className="text-sm font-black text-gray-800 uppercase tracking-tighter">Submitted Documents (Multiple)</h4>
            <label className="bg-blue-600 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 transition-all">
               <Plus size={16} /> Add Multi Forms
               <input type="file" multiple className="hidden" accept=".pdf,image/*" onChange={async (e) => {
                 const files = Array.from(e.target.files || []) as File[];
                 const others = [...(candidate.otherDocuments || [])];
                 for (const file of files) {
                   const base64 = await new Promise<string>((resolve) => {
                     const reader = new FileReader();
                     reader.onload = (re) => resolve(re.target?.result as string);
                     reader.readAsDataURL(file);
                   });
                   others.push({ name: file.name, url: base64 });
                 }
                 await api.updateCandidate(candidate.id, { otherDocuments: others });
                 onUpdate();
               }} />
            </label>
         </div>
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(candidate.otherDocuments || []).map((doc, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between group">
                 <div className="flex items-center gap-3 overflow-hidden">
                    <FileText size={18} className="text-red-500 shrink-0" />
                    <span className="text-[10px] font-bold text-gray-600 truncate uppercase tracking-tighter">{doc.name}</span>
                 </div>
                 <button 
                  onClick={async () => {
                    const filtered = candidate.otherDocuments?.filter((_, i) => i !== idx);
                    await api.updateCandidate(candidate.id, { otherDocuments: filtered });
                    onUpdate();
                  }}
                  className="text-gray-300 hover:text-red-500 transition-colors"
                 >
                    <Trash2 size={14} />
                 </button>
              </div>
            ))}
            {(candidate.otherDocuments || []).length === 0 && (
              <div className="col-span-full py-10 text-center opacity-30">
                 <FileText size={40} className="mx-auto mb-3" />
                 <p className="text-[10px] font-black uppercase tracking-widest">No additional documents</p>
              </div>
            )}
         </div>
      </div>
    </div>
  );
}

function UploadButton({ label, value, onUpload }: { label: string, value?: string, onUpload: (url: string) => Promise<void> }) {
  const [loading, setLoading] = useState(false);
  return (
    <div className={`p-5 rounded-2xl border transition-all ${value ? 'bg-green-50/50 border-green-100' : 'bg-white border-gray-100 shadow-sm'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${value ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
           <FileText size={20} />
        </div>
        {value && <CheckCircle2 size={16} className="text-green-500" />}
      </div>
      <h5 className="text-[11px] font-black text-gray-800 uppercase tracking-tight mb-1">{label}</h5>
      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-6">{value ? 'Document Uploaded' : 'Not Uploaded Yet'}</p>
      
      <label className={`w-full flex justify-center items-center py-3 rounded-xl text-[10px] font-black uppercase tracking-widest cursor-pointer transition-all border ${
        value 
          ? 'bg-white border-green-200 text-green-700 hover:bg-green-50' 
          : 'bg-gray-900 border-gray-900 text-white hover:bg-black shadow-lg shadow-black/10'
      }`}>
        {loading ? 'Uploading...' : value ? 'Update File' : 'Upload File'}
        <input type="file" className="hidden" accept=".pdf,image/*" onChange={async (e) => {
          const file = e.target.files?.[0];
          if (file) {
            setLoading(true);
            const reader = new FileReader();
            reader.onload = async (re) => {
              await onUpload(re.target?.result as string);
              setLoading(false);
            };
            reader.readAsDataURL(file);
          }
        }} />
      </label>
    </div>
  );
}

function ApplicationFormView({ candidate, onUpdate }: { candidate: Candidate, onUpdate: () => void }) {
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64Content = e.target?.result as string;
      try {
        await api.updateCandidate(candidate.id, { applicationFormUrl: base64Content });
        alert("Application Form uploaded successfully!");
        onUpdate();
      } catch (error) {
        alert("Failed to upload Application Form.");
      } finally {
        setUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="text-center py-10 space-y-8">
       <div className={`bg-gray-50 p-10 rounded-[3rem] border border-dashed transition-all ${candidate.applicationFormUrl ? 'border-green-200' : 'border-gray-200'}`}>
          {candidate.applicationFormUrl ? (
            <div className="mb-6">
              {candidate.applicationFormUrl.startsWith('data:application/pdf') ? (
                <iframe src={candidate.applicationFormUrl} className="w-full h-64 rounded-2xl border bg-white mb-4 shadow-inner" title="PDF Preview" />
              ) : (
                <CheckCircle2 size={64} className="mx-auto text-green-500 mb-6" />
              )}
            </div>
          ) : (
            <FileText size={64} className="mx-auto text-gray-200 mb-6" />
          )}
          <h4 className="text-2xl font-black text-gray-800 uppercase tracking-tighter">
            {candidate.applicationFormUrl ? 'Application Form Uploaded' : 'Upload Application Form'}
          </h4>
          <p className="text-gray-400 text-[11px] font-bold uppercase tracking-widest mt-3 max-w-sm mx-auto leading-relaxed">
            {candidate.applicationFormUrl 
              ? 'A custom application form has been pinned to this candidate profile and is now visible in their portal.' 
              : 'Add a custom PDF or scanned application form for this candidate to view in their dashboard.'}
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
             {candidate.applicationFormUrl ? (
               <>
                 <a 
                   href={candidate.applicationFormUrl} 
                   download={`ApplicationForm_${candidate.registrationNumber}.pdf`}
                   className="bg-green-600 text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3"
                 >
                    <Download size={18} /> Download Form
                 </a>
                 <label className="bg-white text-gray-800 px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] border-2 border-gray-100 shadow-sm flex items-center justify-center gap-3 cursor-pointer hover:bg-gray-50 transition-all">
                    <Upload size={18} /> Update Form
                    <input type="file" className="hidden" accept=".pdf,image/*" onChange={handleFileUpload} disabled={uploading} />
                 </label>
               </>
             ) : (
               <label className="bg-[#D41B2C] text-white px-12 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50">
                  {uploading ? 'Processing File...' : <><Upload size={20} /> Attach/Upload Form</>}
                  <input type="file" className="hidden" accept=".pdf,image/*" onChange={handleFileUpload} disabled={uploading} />
               </label>
             )}
          </div>
       </div>

       {candidate.applicationFormUrl && (
         <div className="flex items-center justify-center gap-3 text-red-500 font-bold uppercase text-[9px] tracking-widest">
            <AlertCircle size={14} /> 
            This file is encrypted and stored securely in the circle repository.
         </div>
       )}
    </div>
  );
}


// --- VACANCY MANAGER ---
function VacancyManager({ vacancies, onUpdate }: { vacancies: Vacancy[], onUpdate: () => void }) {
  const [newVacancy, setNewVacancy] = useState<Partial<Vacancy>>({
    division: 'Jabalpur',
    office: '',
    postType: PostType.BPM,
    category: 'UR',
    basicPay: '12000',
    isVacant: true
  });

  const handleAdd = async () => {
    await api.createVacancy(newVacancy);
    setNewVacancy({ ...newVacancy, office: '' });
    onUpdate();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <Building2 size={28} className="text-blue-600" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Vacancy Management</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Select a Circle and Division to add branch office vacancies with post type, category, and basic pay.</p>
       </div>
       <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-3xl p-10 shadow-sm border border-gray-100 space-y-8 sticky top-10">
             <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight">Add New Vacancy</h3>
             <div className="space-y-4">
                <FormSelect label="Division" options={['Jabalpur', 'Sagar', 'Bhopal', 'Indore']} value={newVacancy.division} onChange={(v: string) => setNewVacancy({...newVacancy, division: v})} />
                <FormField label="Branch Office Name" value={newVacancy.office} onChange={(v: string) => setNewVacancy({...newVacancy, office: v})} />
                <FormSelect label="Post Type" options={[PostType.BPM, PostType.ABPM]} value={newVacancy.postType} onChange={(v: any) => setNewVacancy({...newVacancy, postType: v})} />
                <FormSelect label="Category" options={['UR', 'OBC', 'SC', 'ST', 'EWS']} value={newVacancy.category} onChange={(v: string) => setNewVacancy({...newVacancy, category: v})} />
                <FormField label="Basic Pay (TRCA)" value={newVacancy.basicPay} onChange={(v: string) => setNewVacancy({...newVacancy, basicPay: v})} />
             </div>
             <button 
               onClick={handleAdd}
               className="w-full bg-[#1E293B] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:shadow-2xl transition-all"
             >
                Dispatch Opportunity
             </button>
          </div>
       </div>

       <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/5">
             <h3 className="font-black text-gray-800 uppercase tracking-tight">Master Vacancy Repository</h3>
             <span className="bg-gray-100 px-4 py-1.5 rounded-full text-[10px] font-black text-gray-400">{vacancies.length} POOLS</span>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                   <tr className="text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-50">
                      <th className="px-8 py-6">Location</th>
                      <th className="px-8 py-6">Post Details</th>
                      <th className="px-8 py-6">Category</th>
                      <th className="px-8 py-6 text-right">Status</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-sm font-bold">
                   {vacancies.map(v => (
                     <tr key={v.id} className="hover:bg-gray-50 transition-all">
                        <td className="px-8 py-6 text-gray-800">{v.office} <span className="text-[10px] text-gray-400 ml-2 uppercase">({v.division})</span></td>
                        <td className="px-8 py-6 text-gray-600 uppercase">{v.postType} @ ₹{v.basicPay}</td>
                        <td className="px-8 py-6"><span className="bg-gray-100 px-3 py-1 rounded-lg text-gray-600">{v.category}</span></td>
                        <td className="px-8 py-6 text-right">
                           <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${v.isVacant ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {v.isVacant ? 'Vacant' : 'Filled'}
                           </span>
                        </td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
}

// Extra modules like Slip Gallery and Fee Manager omitted for brevity in this turn but can be expanded.
function FeeStatusManager({ candidates, onUpdate }: { candidates: Candidate[], onUpdate: () => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filtered = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.registrationNumber.includes(searchTerm)
  );

  const handleToggleFee = async (id: string, current: string) => {
    const newStatus = current === 'Paid' ? 'Pending' : 'Paid';
    await api.updateCandidate(id, { feeStatus: newStatus as any });
    onUpdate();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <CreditCard size={28} className="text-blue-900" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Fee Status</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">View and update fee payment status for all candidates.</p>
       </div>

       <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 w-full md:w-96">
          <div className="relative group">
             <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
             <input 
                type="text"
                placeholder="Search by name or Reg No..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border-transparent rounded-xl py-3 pl-12 pr-4 text-xs font-bold outline-none focus:border-red-500 transition-all placeholder:text-gray-300"
             />
          </div>
       </div>

       <div className="bg-white border border-gray-100 rounded-3xl min-h-[500px] flex flex-col shadow-sm overflow-hidden">
          {filtered.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-20 text-center opacity-40">
               <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mb-6">
                  <span className="text-4xl font-black text-gray-200">₹</span>
               </div>
               <p className="text-xs font-black uppercase tracking-widest text-gray-400">No candidates found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead>
                     <tr className="bg-gray-50/50 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100">
                        <th className="px-8 py-6">Candidate Info</th>
                        <th className="px-8 py-6 text-center">Division</th>
                        <th className="px-8 py-6 text-center">Fee Status</th>
                        <th className="px-8 py-6 text-right">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                     {filtered.map(c => (
                        <tr key={c.id} className="group hover:bg-gray-50/50 transition-all">
                           <td className="px-8 py-6">
                              <div className="font-bold text-gray-900 uppercase tracking-tight">{c.name}</div>
                              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{c.registrationNumber}</div>
                           </td>
                           <td className="px-8 py-6 text-center">
                              <span className="text-[11px] font-black text-gray-500 uppercase">{c.verificationDivision || 'N/A'}</span>
                           </td>
                           <td className="px-8 py-6 text-center">
                              <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${c.feeStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                 {c.feeStatus || 'Pending'}
                              </span>
                           </td>
                           <td className="px-8 py-6 text-right">
                              <button 
                                onClick={() => handleToggleFee(c.id, c.feeStatus || 'Pending')}
                                className={`px-5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all border ${c.feeStatus === 'Paid' ? 'bg-red-50 border-red-100 text-red-600 hover:bg-red-600 hover:text-white' : 'bg-green-50 border-green-100 text-green-600 hover:bg-green-600 hover:text-white'}`}
                              >
                                 {c.feeStatus === 'Paid' ? 'Mark Unpaid' : 'Mark Paid'}
                              </button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          )}
       </div>
    </div>
  );
}

function DocumentManager({ candidates }: { candidates: Candidate[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState('');
  
  const selectedCandidate = candidates.find(c => c.id === selectedId);
  const filtered = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.registrationNumber.includes(searchTerm)
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <FileCheck size={28} className="text-blue-700" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Document Management</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Upload and manage candidate documents (13 types). Re-upload allowed at any time.</p>
       </div>

       {/* SELECT CANDIDATE */}
       <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-8">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">SELECT CANDIDATE</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="relative group">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                   type="text"
                   placeholder="Search by name or Registration No..."
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-xs font-bold outline-none focus:border-blue-500 transition-all placeholder:text-gray-300"
                />
             </div>
             <select 
               value={selectedId}
               onChange={(e) => setSelectedId(e.target.value)}
               className="w-full bg-white border border-gray-200 rounded-xl py-3 px-5 text-xs font-bold outline-none focus:border-blue-500 transition-all appearance-none"
             >
                <option value="">-- Select a candidate --</option>
                {filtered.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.registrationNumber})</option>
                ))}
             </select>
          </div>
       </div>

       {/* RESULTS AREA */}
       <div className="bg-white border border-gray-100 rounded-3xl min-h-[500px] flex flex-col shadow-sm overflow-hidden">
          {!selectedCandidate ? (
            <div className="flex-1 flex items-center justify-center text-center p-20">
               <div className="space-y-4">
                  <div className="w-20 h-20 bg-gray-50 text-gray-200 rounded-3xl flex items-center justify-center mx-auto mb-6">
                     <FileText size={40} />
                  </div>
                  <h4 className="text-xl font-black text-gray-900 uppercase tracking-tighter opacity-40">Select a candidate above to manage their documents</h4>
               </div>
            </div>
          ) : (
            <div className="p-10 space-y-10">
               <div className="flex items-center justify-between pb-8 border-b border-gray-100">
                  <div className="flex items-center gap-6">
                     <div className="w-20 h-20 rounded-2xl bg-blue-50 border-2 border-blue-100 flex items-center justify-center font-black text-blue-600 text-2xl overflow-hidden shadow-inner">
                        {selectedCandidate.photo ? <img src={selectedCandidate.photo} className="w-full h-full object-cover" /> : selectedCandidate.name[0]}
                     </div>
                     <div>
                        <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">{selectedCandidate.name}</h3>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">{selectedCandidate.registrationNumber}</p>
                     </div>
                  </div>
                  <div className="text-right">
                     <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">Status</p>
                     <span className="px-5 py-2 bg-blue-100 text-blue-700 rounded-full text-[11px] font-black uppercase tracking-widest">{selectedCandidate.status}</span>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {["10th Marks Memo", "12th Marks Memo", "Aadhaar Card", "PAN Card", "Community Certificate", "Domicile Certificate", "Income Certificate", "Computer Certificate", "Disability Certificate", "EWS Certificate", "Experience Letter", "Character Certificate", "Attestation Form"].map((docName) => (
                    <div key={docName} className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 space-y-5 hover:border-blue-200 transition-all group">
                       <div className="flex items-center justify-between">
                          <div className="p-2 bg-white rounded-lg shadow-sm">
                             <FileText size={18} className="text-gray-400" />
                          </div>
                          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-[9px] font-black uppercase">Pending</span>
                       </div>
                       <div className="space-y-1">
                          <p className="text-[11px] font-black text-gray-800 uppercase tracking-widest">{docName}</p>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Required for verification</p>
                       </div>
                       <button className="w-full bg-white border border-gray-200 py-3 rounded-xl shadow-sm text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                          <Upload size={14} /> Upload Doc
                       </button>
                    </div>
                  ))}
               </div>
            </div>
          )}
       </div>
    </div>
  );
}
function Notifications() {
  const [notifications, setNotifications] = useState<OfficialUpdate[]>([]);
  const [newUpdate, setNewUpdate] = useState<Partial<OfficialUpdate>>({
    category: 'officialLetter',
    date: format(new Date(), 'yyyy-MM-dd'),
    title: '',
    content: '',
    pdfUrl: '',
    isActive: true,
    isNew: true
  });

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const data = await api.getNotifications();
    setNotifications(data);
  };

  const handleAdd = async () => {
    if (!newUpdate.title) return;
    await api.createNotification(newUpdate);
    setNewUpdate({
      ...newUpdate,
      title: '',
      content: '',
      pdfUrl: ''
    });
    loadNotifications();
  };

  const handleDelete = async (id: string) => {
    await api.deleteNotification(id);
    loadNotifications();
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <AlertCircle size={28} className="text-blue-600" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Notifications Management</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Manage official letters, tenders, and recruitment notices shown on the public portal.</p>
       </div>

       {/* ADD FORM */}
       <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm space-y-8">
          <div className="flex items-center gap-3 pb-4 border-b border-gray-50">
             <Plus size={18} className="text-red-500" />
             <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">Add New Update</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <FormSelect 
               label="CATEGORY" 
               required 
               options={['officialLetter', 'tender', 'recruitment']} 
               value={newUpdate.category} 
               onChange={(v: any) => setNewUpdate({...newUpdate, category: v})} 
             />
             <FormField 
               label="DATE" 
               required 
               type="date" 
               value={newUpdate.date} 
               onChange={(v: string) => setNewUpdate({...newUpdate, date: v})} 
             />
             <div className="md:col-span-2">
                <FormField 
                  label="TITLE" 
                  required 
                  placeholder="Enter notification title..." 
                  value={newUpdate.title} 
                  onChange={(v: string) => setNewUpdate({...newUpdate, title: v})} 
                />
             </div>
             <div className="md:col-span-2 space-y-2">
                <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest ml-1">DESCRIPTION (optional)</label>
                <textarea 
                  className="w-full bg-white border border-gray-200 rounded-xl px-5 py-4 text-xs font-bold text-gray-800 outline-none focus:border-red-500 transition-all min-h-[120px] placeholder:text-gray-300"
                  placeholder="Enter additional details or description..."
                  value={newUpdate.content}
                  onChange={(e) => setNewUpdate({...newUpdate, content: e.target.value})}
                />
             </div>
             <div className="md:col-span-2">
                <FormField 
                  label="PDF URL (optional)" 
                  placeholder="https://..." 
                  value={newUpdate.pdfUrl} 
                  onChange={(v: string) => setNewUpdate({...newUpdate, pdfUrl: v})} 
                />
             </div>
          </div>
          <div className="flex justify-end">
             <button onClick={handleAdd} className="bg-red-700 text-white px-10 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl flex items-center gap-2 hover:bg-red-800 transition-all">
                <Plus size={16} /> Add Update
             </button>
          </div>
       </div>

       {/* LIST */}
       <div className="bg-white border border-gray-100 rounded-3xl shadow-sm min-h-[400px] flex flex-col overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
             <div className="flex items-center gap-3">
                <Users size={18} className="text-red-500" />
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-widest">All Updates ({notifications.length})</h3>
             </div>
             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Newest first</span>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left">
                <thead>
                   <tr className="bg-gray-50/50 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100">
                      <th className="px-8 py-6">DATE</th>
                      <th className="px-8 py-6">CATEGORY</th>
                      <th className="px-8 py-6">TITLE</th>
                      <th className="px-8 py-6 text-center">PDF</th>
                      <th className="px-8 py-6 text-center">STATUS</th>
                      <th className="px-8 py-6 text-right">ACTIONS</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {notifications.map(n => (
                     <tr key={n.id} className="group hover:bg-gray-50/50 transition-all">
                        <td className="px-8 py-6 text-[11px] font-bold text-gray-500">{n.date}</td>
                        <td className="px-8 py-6">
                           <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded text-[9px] font-black uppercase border border-blue-100">{n.category}</span>
                        </td>
                        <td className="px-8 py-6 max-w-md">
                           <p className="font-bold text-gray-900 text-xs leading-tight">{n.title}</p>
                           {n.content && <p className="text-[9px] font-bold text-gray-400 mt-1 line-clamp-1">{n.content}</p>}
                        </td>
                        <td className="px-8 py-6 text-center text-gray-300">—</td>
                        <td className="px-8 py-6 text-center">
                           <div className="flex items-center justify-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                              <span className="text-[9px] font-black text-green-600 uppercase">Active</span>
                           </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                           <button onClick={() => handleDelete(n.id)} className="p-2 text-red-400 hover:text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-all">
                              <Trash2 size={16} />
                           </button>
                        </td>
                     </tr>
                    ))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
}

function SlipGallery({ candidates }: any) {
  const [formData, setFormData] = useState({
    date: format(new Date(), 'yyyy-MM-dd'),
    mode: 'Online',
    objective: '',
    status: 'Registration',
    from: '',
    to: '',
    place: '',
    amount: '',
    amountWords: ''
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-[1400px] mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <Printer size={28} className="text-blue-900" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Slip Generate</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Fill transaction details to generate an official payment receipt</p>
       </div>

       <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-10 space-y-12">
          <div className="space-y-8">
             <h4 className="text-[12px] font-black text-gray-900 uppercase tracking-[0.2em] border-b border-gray-100 pb-4">SECTION 1 — TRANSACTION DETAILS</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField label="Transaction Date" type="date" required value={formData.date} onChange={(v: string) => setFormData({...formData, date: v})} />
                <FormSelect label="Mode of Payment" required options={['Online', 'Offline Cash', 'Cheque/DD', 'P.O Order']} value={formData.mode} onChange={(v: string) => setFormData({...formData, mode: v})} />
                <div className="md:col-span-2">
                   <FormField label="Objective" required placeholder="Purpose / description of the payment..." value={formData.objective} onChange={(v: string) => setFormData({...formData, objective: v})} />
                </div>
                <div className="md:col-span-2">
                   <RadioGroup label="Transaction Status" required options={['Registration', 'Approval', 'Completed']} value={formData.status} onChange={(v: string) => setFormData({...formData, status: v})} />
                </div>
             </div>
          </div>

          <div className="space-y-8">
             <h4 className="text-[12px] font-black text-gray-900 uppercase tracking-[0.2em] border-b border-gray-100 pb-4">SECTION 2 — TRANSACTION PARTIES</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField label="From" required placeholder="Payer name / organization" value={formData.from} onChange={(v: string) => setFormData({...formData, from: v})} />
                <FormField label="To" required placeholder="Receiver name / organization" value={formData.to} onChange={(v: string) => setFormData({...formData, to: v})} />
                <div className="md:col-span-2">
                   <FormField label="Place" required placeholder="City / location where transaction takes place" value={formData.place} onChange={(v: string) => setFormData({...formData, place: v})} />
                </div>
             </div>
          </div>

          <div className="space-y-8">
             <h4 className="text-[12px] font-black text-gray-900 uppercase tracking-[0.2em] border-b border-gray-100 pb-4">SECTION 3 — TRANSACTION AMOUNT</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField label="Amount (₹)" required placeholder="0.00" value={formData.amount} onChange={(v: string) => setFormData({...formData, amount: v})} />
                <FormField label="Amount in Words" required placeholder="e.g. Five Hundred Rupees Only" value={formData.amountWords} onChange={(v: string) => setFormData({...formData, amountWords: v})} />
             </div>
          </div>

          <div className="space-y-8">
             <h4 className="text-[12px] font-black text-gray-900 uppercase tracking-[0.2em] border-b border-gray-100 pb-4">SECTION 4 — SIGNATURES</h4>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                   <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Payment Done By (Signature)</label>
                   <div className="bg-gray-50 border-2 border-dashed border-gray-100 rounded-2xl h-24 flex flex-col items-center justify-center gap-2 group hover:border-blue-200 transition-all cursor-pointer">
                      <Upload size={20} className="text-gray-300 group-hover:text-blue-500" />
                      <span className="text-[10px] font-black text-gray-400 group-hover:text-blue-600 uppercase">Upload Signature Image</span>
                   </div>
                </div>
                <div className="space-y-4">
                   <label className="text-[11px] font-black text-gray-600 uppercase tracking-widest">Received By (Signature)</label>
                   <div className="bg-gray-50 border-2 border-dashed border-gray-100 rounded-2xl h-24 flex flex-col items-center justify-center gap-2 group hover:border-blue-200 transition-all cursor-pointer">
                      <Upload size={20} className="text-gray-300 group-hover:text-blue-500" />
                      <span className="text-[10px] font-black text-gray-400 group-hover:text-blue-600 uppercase">Upload Signature Image</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="pt-8 border-t border-gray-50 flex justify-end">
             <button className="bg-blue-900 text-white px-12 py-4 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl flex items-center gap-3 hover:bg-blue-800 transition-all">
                <Printer size={18} /> Generate Slip
             </button>
          </div>
       </div>
    </div>
  );
}

