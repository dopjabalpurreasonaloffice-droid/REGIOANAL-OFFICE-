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
  Loader2,
  Save,
  Upload,
  X,
  Search,
  Filter,
  Plus,
  Check,
  Trash2,
  Download,
  Files,
  Edit
} from 'lucide-react';
import { api } from '../../lib/api';
import { Candidate, Vacancy, PostType, OfficialUpdate, DivisionResult, ShortlistedCandidate } from '../../types';
import { format } from 'date-fns';
import { GovernmentHeader } from '../../components/GovernmentHeader';
import { motion, AnimatePresence } from 'motion/react';

const DIVISIONS = [
  'Jabalpur', 'Sagar', 'Bhopal', 'Indore', 'Gwalior', 'Rewa', 'Ujjain', 
  'Ratlam', 'Chhindwara', 'Balaghat', 'Hoshangabad', 'Khandwa', 'Mandsaur', 
  'Morena', 'Vidisha', 'Sehore', 'Betul', 'Damoh', 'Satna', 'Shahdol', 
  'Tikamgarh', 'Dewas', 'Shajapur', 'Rajgarh', 'Chhatarpur', 'Seoni', 
  'Narsinghpur', 'Katni', 'Shivpuri', 'Guna', 'Ashoknagar', 'Anuppur',
  'Alirajpur', 'Agar Malwa', 'Burhanpur', 'Barwani', 'Bhind', 'Datia',
  'Dhar', 'Dindori', 'Harda', 'Jhabua', 'Khargone', 'Mandla', 'Neemuch',
  'Niwari', 'Panna', 'Raisen', 'Sidhi', 'Singrauli',
  'Sheopur', 'Umaria'
].sort();

type Module = 'dashboard' | 'register' | 'supplementary' | 'manage' | 'docs' | 'vacancy' | 'slips' | 'fees' | 'notifications' | 'results';

export default function CandidateAdmin() {
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [results, setResults] = useState<DivisionResult[]>([]);
  const [selectedResultDivision, setSelectedResultDivision] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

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
    setIsLoading(true);
    setError('');
    console.log('Initiating admin database refresh...');
    
    try {
      api.clearCache();
      try {
        const c = await api.getCandidates();
        console.log('Admin Page loader: successfully fetched', c.length, 'candidates.');
        setCandidates(c);
      } catch (cErr: any) {
        console.error('Admin loader error fetching candidates:', cErr);
        setError(prev => prev ? `${prev} | Candidates error: ${cErr.message}` : `Candidates error: ${cErr.message}`);
      }

      try {
        const v = await api.getVacancies();
        console.log('Admin Page loader: successfully fetched', v.length, 'vacancies.');
        setVacancies(v);
      } catch (vErr: any) {
        console.error('Admin loader error fetching vacancies:', vErr);
        setError(prev => prev ? `${prev} | Vacancies error: ${vErr.message}` : `Vacancies error: ${vErr.message}`);
      }

      try {
        const r = await api.getResults();
        console.log('Admin Page loader: successfully fetched results.');
        setResults(r || []);
      } catch (rErr: any) {
        console.error('Admin loader error fetching division results:', rErr);
        setError(prev => prev ? `${prev} | Results error: ${rErr.message}` : `Results error: ${rErr.message}`);
      }
    } catch (globalErr: any) {
      console.error('Global administrative panel loading error:', globalErr);
      setError(globalErr.message || 'Global database communication error.');
    } finally {
      setIsLoading(false);
    }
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

      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden relative">
        {/* Mobile Toggle Button */}
        <div className="lg:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-[55]">
           <div className="flex items-center gap-2">
              <div className="bg-[#b91c1c] text-white p-1 rounded font-black text-[10px]">ADMIN</div>
              <h3 className="font-black text-gray-800 text-xs">PANEL</h3>
           </div>
           <button 
             onClick={() => {
               const sidebar = document.getElementById('admin-sidebar');
               sidebar?.classList.toggle('hidden');
             }}
             className="bg-gray-100 p-2 rounded-lg"
           >
              <LayoutDashboard size={18} className="text-gray-600" />
           </button>
        </div>

        {/* 4. Sidebar */}
        <aside 
          id="admin-sidebar"
          className="w-full lg:w-64 bg-white border-r border-gray-200 shrink-0 overflow-y-auto hidden lg:block absolute lg:relative inset-0 lg:inset-auto z-[50] lg:z-30"
        >
          <div className="px-6 py-6 border-b border-gray-100 mb-2 flex items-center justify-between">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">NAVIGATION</h3>
            <button 
              onClick={() => document.getElementById('admin-sidebar')?.classList.add('hidden')}
              className="lg:hidden text-gray-400 hover:text-red-500"
            >
              <X size={18} />
            </button>
          </div>
          <nav className="px-3 space-y-1">
             <SidebarItem active={activeModule === 'dashboard'} label="Home Page" icon={HomeIcon} onClick={() => { setActiveModule('dashboard'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={false} label="Public Portal" icon={ExternalLink} onClick={() => navigate('/')} />
             <SidebarItem active={activeModule === 'dashboard'} label="Dashboard" icon={LayoutDashboard} onClick={() => { setActiveModule('dashboard'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'register'} label="Register Candidate" icon={UserPlus} onClick={() => { setActiveModule('register'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'supplementary'} label="Supplementary Reg." icon={FileText} onClick={() => { setActiveModule('supplementary'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'manage'} label="Candidate Management" icon={Users} onClick={() => { setActiveModule('manage'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'docs'} label="Document Management" icon={FileCheck} onClick={() => { setActiveModule('docs'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'fees'} label="Fee Status" icon={CreditCard} onClick={() => { setActiveModule('fees'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'vacancy'} label="Vacancy Management" icon={Building2} onClick={() => { setActiveModule('vacancy'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
             <SidebarItem active={activeModule === 'slips'} label="Slip Generate" icon={Printer} onClick={() => { setActiveModule('slips'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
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
                               document.getElementById('admin-sidebar')?.classList.add('hidden');
                            }}
                         />
                      );
                   })}
                </AdminSidebarSubItem>
             </AdminSidebarExpandableItem>
             <SidebarItem active={activeModule === 'notifications'} label="Notifications" icon={AlertCircle} onClick={() => { setActiveModule('notifications'); document.getElementById('admin-sidebar')?.classList.add('hidden'); }} />
          </nav>
        </aside>

        {/* 5. Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-10 bg-[#f8fafc]">
          {/* Database Info / Error Panel */}
          {error && (
            <div className="bg-red-50 text-red-700 p-5 rounded-3xl mb-8 flex items-start gap-4 text-xs font-bold border border-red-100 shadow-sm">
              <AlertCircle size={20} className="shrink-0 mt-0.5 text-red-500" />
              <div className="space-y-1">
                <p className="font-extrabold uppercase tracking-wide text-[10px]">Database Connection Alert</p>
                <p className="text-red-600/90 leading-relaxed font-mono">{error}</p>
                <p className="text-[10px] text-red-500 font-normal uppercase tracking-wider">Please review Firestore connection, project ID configuration, or security rules.</p>
              </div>
            </div>
          )}

          {/* Database Fetching Loader */}
          {isLoading && (
            <div className="bg-blue-50 text-blue-700 p-4 rounded-3xl mb-8 flex items-center gap-3 text-xs font-bold border border-blue-100/50 shadow-sm animate-pulse">
              <Loader2 size={18} className="animate-spin text-blue-500 shrink-0" />
              <span className="uppercase tracking-wide text-[10px]">Synchronizing with Regional Office database...</span>
            </div>
          )}

          {activeModule === 'dashboard' && (
            <div className="space-y-12 max-w-full mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700">
               {/* Welcome Message & Admin Utilities */}
               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                  <div className="space-y-2">
                     <h2 className="text-2xl font-black text-gray-900 tracking-tighter uppercase flex items-center gap-3">
                        Welcome back, jbpinsp481666 👋
                     </h2>
                     <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-3">
                        <Calendar size={14} className="text-red-500" />
                        {format(currentTime, 'EEEE, dd MMMM yyyy')} <span className="opacity-40">•</span> {format(currentTime, 'HH:mm:ss a')}
                     </p>
                  </div>
                  <div className="shrink-0">
                     <button
                        type="button"
                        onClick={async () => {
                           if (confirm("Are you sure you want to seed / restore candidate records? This will ensure all default candidate credentials work on the portal.")) {
                              setIsLoading(true);
                              try {
                                 api.clearCache();
                                 await api.restoreCandidates();
                                 api.clearCache();
                                 await refreshData();
                                 alert("Candidate Data Seeded / Restored successfully!\n\nEmail: rahul@gmail.com\nPassword: Dop@481666");
                              } catch (e: any) {
                                 alert("Error restoring candidates: " + e.message);
                              } finally {
                                 setIsLoading(false);
                              }
                           }
                        }}
                        className="w-full sm:w-auto bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 text-[11px] font-black uppercase tracking-wider py-4 px-6 rounded-2xl transition-all shadow-sm active:scale-95 duration-150 flex items-center justify-center gap-2"
                     >
                        Restore Candidate Data
                     </button>
                  </div>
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
          {activeModule === 'register' && <RegisterForm vacancies={vacancies} onSave={() => { refreshData(); setActiveModule('manage'); }} />}
          {activeModule === 'supplementary' && <SupplementaryRegistration vacancies={vacancies} onSave={() => { refreshData(); setActiveModule('manage'); }} />}
          {activeModule === 'manage' && <CandidateTable candidates={candidates} onUpdate={refreshData} />}
          {activeModule === 'vacancy' && <VacancyManager vacancies={vacancies} onUpdate={refreshData} />}
          {activeModule === 'fees' && <FeeStatusManager candidates={candidates} onUpdate={refreshData} />}
          {activeModule === 'docs' && <DocumentManager candidates={candidates} onUpdate={refreshData} />}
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
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Shortlisted PDF Document</label>
                  <div className="flex gap-4">
                    <input 
                      className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:border-red-500 outline-none transition-all"
                      placeholder="Upload PDF or enter URL..."
                      value={currentResult.pdfUrl || ''}
                      onChange={e => setCurrentResult({...currentResult, pdfUrl: e.target.value})}
                    />
                    <div className="relative overflow-hidden">
                       <button className="bg-blue-600 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-2 hover:bg-blue-700 transition-all">
                          <Upload size={16} /> Upload PDF
                       </button>
                       <input 
                          type="file" 
                          accept=".pdf"
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={(e) => {
                             const file = e.target.files?.[0];
                             if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                   setCurrentResult({...currentResult, pdfUrl: reader.result as string});
                                };
                                reader.readAsDataURL(file);
                             }
                          }}
                       />
                    </div>
                  </div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1 ml-1">
                     Upload the official PDF list. If already uploaded, the link will appear above.
                  </p>
               </div>
               
               <div className="space-y-2 md:col-start-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Supplementary List 1 PDF Document</label>
                  <div className="flex gap-4">
                    <input 
                      className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-bold focus:border-red-500 outline-none transition-all"
                      placeholder="Upload Supplementary PDF or enter URL..."
                      value={currentResult.supplementaryPdfUrl || ''}
                      onChange={e => setCurrentResult({...currentResult, supplementaryPdfUrl: e.target.value})}
                    />
                    <div className="relative overflow-hidden">
                       <button className="bg-orange-600 text-white px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-2 hover:bg-orange-700 transition-all">
                          <Upload size={16} /> Upload PDF
                       </button>
                       <input 
                          type="file" 
                          accept=".pdf"
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={(e) => {
                             const file = e.target.files?.[0];
                             if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                   setCurrentResult({...currentResult, supplementaryPdfUrl: reader.result as string});
                                };
                                reader.readAsDataURL(file);
                             }
                          }}
                       />
                    </div>
                  </div>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1 ml-1">
                     Upload the Supplementary List 1 PDF. If already uploaded, the link will appear above.
                  </p>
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
function SupplementaryRegistration({ onSave, vacancies }: { onSave: () => void, vacancies: Vacancy[] }) {
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedOffice, setSelectedOffice] = useState('');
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
    registrationDate: format(new Date(), 'yyyy-MM-dd'),
    approvalDate: format(new Date(), 'yyyy-MM-dd')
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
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
             <FormField 
               label="Registration Number" 
               required 
               value={formData.registrationNumber} 
               onChange={(v: string) => setFormData({...formData, registrationNumber: v})} 
             />
           </div>
           <FormField label="Name" required value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} />
           <FormField label="Father's / Mother's Name" required value={formData.fatherName} onChange={(v: string) => setFormData({...formData, fatherName: v})} />
           
           <FormField label="Mobile Number" required value={formData.mobile} onChange={(v: string) => setFormData({...formData, mobile: v})} />
           <FormField label="Aadhaar Number" value={formData.aadhaar} onChange={(v: string) => setFormData({...formData, aadhaar: v})} />
           <FormField label="Email ID" value={formData.email} onChange={(v: string) => setFormData({...formData, email: v})} />
           
           <FormField label="Date of Birth" required type="date" value={formData.dob} onChange={(v: string) => setFormData({...formData, dob: v})} />
           <FormField label="Registration Date" required type="date" value={formData.registrationDate} onChange={(v: string) => setFormData({...formData, registrationDate: v})} />
           <FormField label="Approval Date" required type="date" value={formData.approvalDate} onChange={(v: string) => setFormData({...formData, approvalDate: v})} />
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

       <FormContainer title="ACADEMIC DETAILS (10TH STANDARD)" icon={BarChart3}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
             <FormField label="State & Year of Passing" value={formData.academic.passingYear} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, passingYear: v}})} />
             <FormSelect label="Board Name" options={['MP Board', 'CBSE', 'ICSE']} value={formData.academic.boardName} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, boardName: v}})} />
             <RadioGroup label="Result Type" required options={['Percentage', 'CGPA', 'Grade/Point']} value={formData.academic.resultType} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, resultType: v}})} />
             <FormField label="Board Remarks" value={formData.academic.remarks} onChange={(v: string) => setFormData({...formData, academic: {...formData.academic, remarks: v}})} />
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
                    {[
                      { name: 'Mathematics', key: 'maths' },
                      { name: 'Hindi', key: 'hindi' },
                      { name: 'English', key: 'english' },
                      { name: 'Science', key: 'science' },
                      { name: 'Social Science', key: 'social' }
                    ].map((sub) => (
                      <tr key={sub.key}>
                         <td className="px-6 py-4 text-[11px] font-bold text-gray-700">{sub.name}</td>
                         <td className="px-6 py-3">
                            <input 
                              type="text" 
                              className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 text-xs font-bold focus:border-red-500 outline-none" 
                              placeholder="Enter marks"
                              value={formData.academic.marks[sub.key]}
                              onChange={(e) => setFormData({
                                ...formData,
                                academic: {
                                  ...formData.academic,
                                  marks: { ...formData.academic.marks, [sub.key]: e.target.value }
                                }
                              })}
                            />
                         </td>
                      </tr>
                    ))}
                    <tr className="bg-white">
                       <td className="px-6 py-4 text-[11px] font-black text-blue-600 uppercase">Percentage Obtained</td>
                       <td className="px-6 py-3">
                          <input 
                            type="text" 
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-xs font-black text-gray-800" 
                            placeholder="e.g. 85.50" 
                            value={formData.academic.marks.percentage}
                            onChange={(e) => setFormData({
                              ...formData,
                              academic: {
                                ...formData.academic,
                                marks: { ...formData.academic.marks, percentage: e.target.value }
                              }
                            })}
                          />
                       </td>
                    </tr>
                 </tbody>
             </table>
          </div>
       </FormContainer>

      {/* POST PREFERENCES */}
      <FormContainer title="POST PREFERENCES" icon={MapPin}>
        <div className="space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormSelect 
                label="Select Division" 
                required 
                options={Array.from(new Set(vacancies.map(v => v.division)))} 
                value={selectedDivision} 
                onChange={(v: string) => {
                  setSelectedDivision(v);
                  setSelectedOffice('');
                }} 
              />
              <FormSelect 
                label="Select Branch Office" 
                required 
                options={vacancies.filter(v => v.division === selectedDivision && v.isVacant).map(v => v.office)} 
                value={selectedOffice} 
                onChange={(v: string) => {
                  setSelectedOffice(v);
                  const vac = vacancies.find(vac => vac.division === selectedDivision && vac.office === v);
                  if (vac) {
                    setFormData({
                      ...formData, 
                      postPreference: `${vac.office} (${vac.postType} - ${vac.category})`,
                      verificationDivision: selectedDivision
                    });
                  }
                }} 
              />
           </div>
           
           {selectedOffice ? (
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-center justify-between animate-in zoom-in-95 duration-300">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-black">
                       <MapPin size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Selected Preference</p>
                       <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{formData.postPreference}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Division</p>
                    <p className="text-sm font-black text-blue-600 uppercase">{selectedDivision}</p>
                 </div>
              </div>
           ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-100 rounded-3xl py-12 flex items-center justify-center text-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-10 leading-loose">
                    No preferences added yet. Select a division and branch office above to see available vacancies.
                 </p>
              </div>
           )}
        </div>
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

function RegisterForm({ onSave, vacancies }: { onSave: () => void, vacancies: Vacancy[] }) {
  const [selectedDivision, setSelectedDivision] = useState('');
  const [selectedOffice, setSelectedOffice] = useState('');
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
    documents: {},
    postPreference: '',
    verificationDivision: '',
    declarations: Array(9).fill(false),
    registrationDate: format(new Date(), 'yyyy-MM-dd'),
    approvalDate: format(new Date(), 'yyyy-MM-dd')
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Register New Candidate</h2>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Fill in all details below and click Save to register the candidate.</p>
      </div>

      {/* PERSONAL DETAILS */}
      <FormContainer title="PERSONAL DETAILS" icon={Users}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="space-y-2">
             <FormField 
               label="Registration Number" 
               required 
               value={formData.registrationNumber} 
               onChange={(v: string) => setFormData({...formData, registrationNumber: v})} 
             />
             <p className="text-[9px] font-black text-gray-400 uppercase text-right">0/20 characters</p>
           </div>
           <FormField label="Name" required placeholder="Full name as per documents" value={formData.name} onChange={(v: string) => setFormData({...formData, name: v})} />
           <FormField label="Father's / Mother's Name" required value={formData.fatherName} onChange={(v: string) => setFormData({...formData, fatherName: v})} />
           
           <FormField label="Mobile Number" required placeholder="10-digit mobile" value={formData.mobile} onChange={(v: string) => setFormData({...formData, mobile: v})} />
           <FormField label="Aadhaar Number" placeholder="12-digit Aadhaar" value={formData.aadhaar} onChange={(v: string) => setFormData({...formData, aadhaar: v})} />
           <FormField label="Email ID" placeholder="candidate@email.com" value={formData.email} onChange={(v: string) => setFormData({...formData, email: v})} />
           
           <FormField label="Date of Birth" required type="date" value={formData.dob} onChange={(v: string) => setFormData({...formData, dob: v})} />
           <FormField label="Registration Date" required type="date" value={formData.registrationDate} onChange={(v: string) => setFormData({...formData, registrationDate: v})} />
           <FormField label="Approval Date" required type="date" value={formData.approvalDate} onChange={(v: string) => setFormData({...formData, approvalDate: v})} />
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
                   {[
                     { name: 'Mathematics', key: 'maths' },
                     { name: 'Hindi', key: 'hindi' },
                     { name: 'English', key: 'english' },
                     { name: 'Science', key: 'science' },
                     { name: 'Social Science', key: 'social' }
                   ].map((sub) => (
                     <tr key={sub.key}>
                        <td className="px-6 py-4 text-[11px] font-bold text-gray-700">{sub.name}</td>
                        <td className="px-6 py-3">
                           <input 
                             type="text" 
                             className="w-full bg-white border border-gray-200 rounded-lg px-4 py-2 text-xs font-bold focus:border-red-500 outline-none" 
                             placeholder="Enter marks"
                             value={formData.academic.marks[sub.key]}
                             onChange={(e) => setFormData({
                               ...formData,
                               academic: {
                                 ...formData.academic,
                                 marks: { ...formData.academic.marks, [sub.key]: e.target.value }
                               }
                             })}
                           />
                        </td>
                     </tr>
                   ))}
                   <tr className="bg-white">
                      <td className="px-6 py-4 text-[11px] font-black text-blue-600 uppercase">Percentage Obtained</td>
                      <td className="px-6 py-3">
                         <input 
                           type="text" 
                           className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-xs font-black text-gray-800" 
                           placeholder="e.g. 85.50" 
                           value={formData.academic.marks.percentage}
                           onChange={(e) => setFormData({
                             ...formData,
                             academic: {
                               ...formData.academic,
                               marks: { ...formData.academic.marks, percentage: e.target.value }
                             }
                           })}
                         />
                      </td>
                   </tr>
                </tbody>
            </table>
         </div>
      </FormContainer>

      {/* POST PREFERENCES */}
      <FormContainer title="POST PREFERENCES" icon={MapPin}>
        <div className="space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormSelect 
                label="Select Division" 
                required 
                options={Array.from(new Set(vacancies.map(v => v.division)))} 
                value={selectedDivision} 
                onChange={(v: string) => {
                  setSelectedDivision(v);
                  setSelectedOffice('');
                }} 
              />
              <FormSelect 
                label="Select Branch Office" 
                required 
                options={vacancies.filter(v => v.division === selectedDivision && v.isVacant).map(v => v.office)} 
                value={selectedOffice} 
                onChange={(v: string) => {
                  setSelectedOffice(v);
                  const vac = vacancies.find(vac => vac.division === selectedDivision && vac.office === v);
                  if (vac) {
                    setFormData({
                      ...formData, 
                      postPreference: `${vac.office} (${vac.postType} - ${vac.category})`,
                      verificationDivision: selectedDivision
                    });
                  }
                }} 
              />
           </div>
           
           {selectedOffice ? (
              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex items-center justify-between animate-in zoom-in-95 duration-300">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-black">
                       <MapPin size={20} />
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Selected Preference</p>
                       <p className="text-sm font-black text-slate-800 uppercase tracking-tight">{formData.postPreference}</p>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Division</p>
                    <p className="text-sm font-black text-blue-600 uppercase">{selectedDivision}</p>
                 </div>
              </div>
           ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-100 rounded-3xl py-12 flex items-center justify-center text-center">
                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-10 leading-loose">
                    No preferences added yet. Select a division and branch office above to see available vacancies.
                 </p>
              </div>
           )}
        </div>
      </FormContainer>

      {/* DOCUMENT VERIFICATION */}
      <FormContainer title="DIVISION FOR DOCUMENT VERIFICATION" icon={Building2}>
         <FormSelect label="Select Division" required options={DIVISIONS} value={formData.verificationDivision} onChange={(v: string) => setFormData({...formData, verificationDivision: v})} />
      </FormContainer>

      {/* DOCUMENT UPLOADS */}
      <FormContainer title="DOCUMENT UPLOADS" icon={Upload}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <DocUploadBox 
             label="10th Marks Memo" 
             required 
             value={formData.documents?.['10th Marks Memo']}
             onUpload={(url: string) => setFormData({...formData, documents: {...(formData.documents || {}), '10th Marks Memo': url}})}
           />
           <DocUploadBox 
             label="Photograph" 
             required 
             value={formData.photo}
             onUpload={(url: string) => setFormData({...formData, photo: url})}
           />
           <DocUploadBox 
             label="Signature" 
             required 
             value={formData.signature}
             onUpload={(url: string) => setFormData({...formData, signature: url})}
           />
           <DocUploadBox 
             label="Community Certificate" 
             required 
             value={formData.documents?.['Community Certificate']}
             onUpload={(url: string) => setFormData({...formData, documents: {...(formData.documents || {}), 'Community Certificate': url}})}
           />
           <DocUploadBox 
             label="Disability Certificate" 
             optional 
             value={formData.documents?.['Disability Certificate']}
             onUpload={(url: string) => setFormData({...formData, documents: {...(formData.documents || {}), 'Disability Certificate': url}})}
           />
           <DocUploadBox 
             label="EWS Certificate" 
             optional 
             value={formData.documents?.['EWS Certificate']}
             onUpload={(url: string) => setFormData({...formData, documents: {...(formData.documents || {}), 'EWS Certificate': url}})}
           />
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

function DocUploadBox({ label, required, optional, onUpload, value }: any) {
  const [localLoading, setLocalLoading] = useState(false);
  
  const handleChange = (e: any) => {
    const file = e.target.files[0];
    if (file) {
      setLocalLoading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpload?.(reader.result as string);
        setLocalLoading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`bg-gray-50/50 p-6 rounded-2xl border space-y-4 shadow-sm group transition-all ${value ? 'border-green-100 bg-green-50/20' : 'border-gray-100'}`}>
       <div className="flex justify-between items-start">
          <div className="space-y-1">
             <p className="text-[11px] font-black text-gray-800 uppercase tracking-widest leading-tight">
                {label} {required && <span className="text-red-500">*</span>}
                {optional && <span className="text-gray-400 font-bold ml-1">(Optional)</span>}
             </p>
             <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tight">PDF / JPG / PNG — max 2MB</p>
          </div>
          {value && (
            <div className="bg-green-500 text-white p-1 rounded-full animate-in zoom-in duration-300">
               <Check size={10} strokeWidth={3} />
            </div>
          )}
       </div>
       
       <div className="relative overflow-hidden group">
          <button className={`w-full py-3 rounded-xl shadow-sm text-[9px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${value ? 'bg-white text-green-600 border border-green-200' : 'bg-white border border-gray-200 text-red-600 hover:bg-red-50 hover:border-red-200'}`}>
             {localLoading ? (
               <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
             ) : (
               <Upload size={16} />
             )}
             {value ? 'Change File' : localLoading ? 'Uploading...' : 'Upload File'}
          </button>
          <input 
            type="file" 
            accept=".pdf,image/*"
            onChange={handleChange}
            className="absolute inset-0 opacity-0 cursor-pointer" 
          />
       </div>
       
       {value && (
         <div className="flex items-center gap-2 bg-white/60 p-2 rounded-lg border border-green-50 animate-in slide-in-from-top-1 duration-300">
            <span className="text-[8px] font-black text-green-600 uppercase tracking-[0.2em]">Ready for Submission</span>
         </div>
       )}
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
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actioningId, setActioningId] = useState<string | null>(null);
  const [showDuplicateCleanerPanel, setShowDuplicateCleanerPanel] = useState(false);

  useEffect(() => {
    if (selectedCandidate) {
      const updated = candidates.find(c => c.id === selectedCandidate.id);
      if (updated) {
        setSelectedCandidate(updated);
      }
    }
  }, [candidates]);

  const filtered = candidates.filter(c => {
    const matchesCircle = !searchCircle || (c.tenthPassedState || '').toLowerCase().includes(searchCircle.toLowerCase());
    const matchesDivision = !searchDivision || (c.verificationDivision || '').toLowerCase().includes(searchDivision.toLowerCase());
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    return matchesCircle && matchesDivision && matchesStatus;
  });

  const getDuplicateGroups = () => {
    const groups: Record<string, Candidate[]> = {};
    candidates.forEach(c => {
      const key = (c.name || '').trim().toLowerCase();
      if (!key) return;
      if (!groups[key]) groups[key] = [];
      groups[key].push(c);
    });
    return Object.values(groups).filter(g => g.length > 1);
  };

  const duplicateGroups = getDuplicateGroups();
  const totalDuplicateProfilesCount = duplicateGroups.reduce((acc, g) => acc + g.length, 0);
  const extraDuplicatesCount = duplicateGroups.reduce((acc, g) => acc + (g.length - 1), 0);

  const handleAction = async (id: string, status: string) => {
    setActioningId(id);
    try {
      await api.updateCandidate(id, { status: status as any });
      onUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setActioningId(null);
    }
  };

  const handleDeleteCandidate = async (id: string) => {
    if (window.confirm('Delete this candidate profile permanently?')) {
      setDeletingId(id);
      setActioningId(id);
      try {
        await api.deleteCandidate(id);
        onUpdate();
      } catch (err) {
        console.error("Delete error:", err);
        alert("Deletion failed: " + (err as Error).message);
      } finally {
        setDeletingId(null);
        setActioningId(null);
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <Users size={28} className="text-[#3b82f6]" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Candidate Management</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Review and manage all candidate applications.</p>
       </div>

       {/* DUPLICATE ALERT BANNER */}
       {duplicateGroups.length > 0 && (
         <div className="bg-amber-50 border border-amber-200/60 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm overflow-hidden relative">
           <div className="flex items-start gap-4">
             <div className="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center font-black shadow-md shrink-0">
               <AlertCircle size={24} />
             </div>
             <div>
               <h3 className="text-sm font-black text-amber-900 uppercase tracking-tight">Duplicate Profiles Detected ({duplicateGroups.length} Names, {totalDuplicateProfilesCount} Total Records)</h3>
               <p className="text-xs text-amber-700/80 font-bold mt-1 uppercase tracking-wider">
                 Found {extraDuplicatesCount} extra duplicate profiles with the exact same name. You can review and delete unnecessary copies instantly to clean up.
               </p>
             </div>
           </div>
           
           <div className="flex items-center gap-3 w-full md:w-auto self-stretch md:self-auto justify-end">
              <button
                 onClick={() => setShowDuplicateCleanerPanel(!showDuplicateCleanerPanel)}
                 className="bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl shadow-lg shadow-amber-600/25 transition-all text-center w-full md:w-auto cursor-pointer"
              >
                 {showDuplicateCleanerPanel ? 'Hide Duplicate Cleaner' : 'Detect & Clean Duplicates'}
              </button>
           </div>
         </div>
       )}

       {/* SMART DUPLICATE CLEANER PANEL */}
       {showDuplicateCleanerPanel && duplicateGroups.length > 0 && (
         <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl p-8 shadow-xl animate-in fade-in duration-300">
           <div className="flex items-center justify-between border-b border-slate-800 pb-6 mb-6">
              <div>
                 <h3 className="text-xl font-black uppercase tracking-tight text-amber-400">🚨 Smart Duplicate Clean-Up panel</h3>
                 <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Review profiles with matching names. Keep the valid one and remove duplicates cleanly.</p>
              </div>
              <button 
                 onClick={() => setShowDuplicateCleanerPanel(false)}
                 className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                 <X size={20} />
              </button>
           </div>

           <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2">
              {duplicateGroups.map((group, gIdx) => {
                 const commonName = group[0].name;
                 return (
                    <div key={gIdx} className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 space-y-4">
                       <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">
                             Group {gIdx + 1}: Name "{commonName}" ({group.length} profiles)
                          </span>
                          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                             Keep at least one valid profile
                          </span>
                       </div>

                       <div className="grid grid-cols-1 gap-3">
                          {group.map((c) => {
                             const isDeleting = deletingId === c.id;
                             return (
                                <div key={c.id} className="bg-slate-900 border border-slate-800/85 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                   <div className="flex items-center gap-4">
                                      <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center font-black text-slate-300 uppercase overflow-hidden ring-1 ring-slate-700 shrink-0">
                                         {c.photo ? <img src={c.photo} className="w-full h-full object-cover" /> : c.name[0]}
                                      </div>
                                      <div>
                                         <div className="flex items-center flex-wrap gap-2">
                                            <p className="text-xs font-bold text-slate-100 uppercase tracking-tight">{c.name}</p>
                                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                               c.status === 'Approved' ? 'bg-green-500/20 text-green-400' : 
                                               c.status === 'Rejected' ? 'bg-red-500/20 text-red-400' : 
                                               'bg-yellow-500/20 text-yellow-400'
                                            }`}>
                                               {c.status || 'Pending'}
                                            </span>
                                         </div>
                                         <p className="text-[9px] text-slate-400 font-semibold uppercase mt-0.5">
                                            Roll No / Reg: <span className="text-white font-mono">{c.registrationNumber}</span> | Division: <span className="text-slate-300">{c.verificationDivision || 'N/A'}</span>
                                         </p>
                                         <p className="text-[9px] text-slate-500 font-semibold uppercase mt-0.5">
                                            Father: <span className="text-slate-300">{c.fatherName || 'N/A'}</span> | Email: <span className="text-slate-300">{c.email || 'N/A'}</span>
                                         </p>
                                      </div>
                                   </div>

                                   <button
                                      disabled={isDeleting}
                                      onClick={async () => {
                                        if (window.confirm(`Are you absolutely sure you want to permanently delete profile of "${c.name}" with registration number: ${c.registrationNumber}?`)) {
                                          setDeletingId(c.id);
                                          try {
                                            await api.deleteCandidate(c.id);
                                            onUpdate();
                                          } catch (err) {
                                            console.error(err);
                                            alert("Error deleting duplicates: " + (err as Error).message);
                                          } finally {
                                            setDeletingId(null);
                                          }
                                        }
                                      }}
                                      className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all text-center flex items-center gap-1.5 cursor-pointer ${
                                        isDeleting 
                                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                          : 'bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20'
                                      }`}
                                   >
                                      {isDeleting ? (
                                         <div className="w-3.5 h-3.5 border-2 border-red-400 border-t-transparent rounded-full animate-spin" />
                                      ) : (
                                         <Trash2 size={12} strokeWidth={2.5} />
                                      )}
                                      Delete This Copy
                                   </button>
                                </div>
                             );
                          })}
                       </div>
                    </div>
                 );
              })}
           </div>
         </div>
       )}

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
                                 {c.feeStatus || 'Unpaid'}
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
                              {c.status === 'Approved' && c.approvalDate && (
                                <div className="mt-2 text-center">
                                  <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest bg-blue-50/50 py-1 px-2.5 rounded-xl border border-blue-100/50 inline-block pointer-events-none">
                                    {c.approvalDate}
                                  </span>
                                </div>
                              )}
                           </td>
                           <td className="px-8 py-6 text-right">
                              <div className="flex justify-end gap-2.5">
                                 <button onClick={() => { setSelectedCandidate(c); setModalTab('info'); }} className="p-2.5 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-600 hover:text-white transition-all shadow-sm border border-amber-100/50" title="Edit Profile">
                                    <Edit size={15} strokeWidth={2.5} />
                                 </button>
                                 <button onClick={() => { setSelectedCandidate(c); setModalTab('docs'); }} className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm border border-blue-100/50" title="Upload Documents">
                                    <Upload size={15} strokeWidth={2.5} />
                                 </button>
                                 <button 
                                   disabled={actioningId === c.id}
                                   onClick={() => handleAction(c.id, 'Approved')} 
                                   className={`p-2.5 rounded-xl transition-all shadow-sm border ${actioningId === c.id ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-green-50 text-green-600 hover:bg-green-600 hover:text-white border-green-100/50'}`} 
                                   title="Approve"
                                 >
                                     {actioningId === c.id ? (
                                       <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                                     ) : (
                                       <Check size={15} strokeWidth={2.5} />
                                     )}
                                 </button>
                                 <button 
                                   disabled={deletingId === c.id || actioningId === c.id}
                                   onClick={() => handleDeleteCandidate(c.id)} 
                                   className={`p-2.5 rounded-xl transition-all shadow-sm border ${deletingId === c.id ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-red-50 text-red-500 hover:bg-red-600 hover:text-white border-red-100/50'}`} 
                                   title="Delete Profile"
                                 >
                                     {deletingId === c.id ? (
                                       <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                                     ) : (
                                       <Trash2 size={15} strokeWidth={2.5} />
                                     )}
                                 </button>
                                 <button 
                                   disabled={deletingId === c.id}
                                   onClick={() => handleDeleteCandidate(c.id)} 
                                   className={`p-2.5 rounded-xl transition-all shadow-sm border ${deletingId === c.id ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-red-50 text-red-500 hover:bg-red-600 hover:text-white border-red-100/50'}`} 
                                   title="Delete Permanent" style={{ display: "none" }}
                                 >
                                    {deletingId === c.id ? (
                                      <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                                    ) : (
                                      <Trash2 size={15} strokeWidth={2.5} />
                                    )}
                                 </button>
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
                     {modalTab === 'info' && <CandidateInfoView candidate={selectedCandidate as Candidate} onUpdate={onUpdate} onClose={() => setSelectedCandidate(null)} />}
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

function CandidateInfoView({ candidate, onUpdate, onClose }: { candidate: Candidate, onUpdate?: () => void, onClose?: () => void }) {
  const [editing, setEditing] = useState(false);
  const [info, setInfo] = useState<any>({ 
    ...candidate,
    presentAddress: candidate.presentAddress || { doorNo: '', street: '', village: '', district: '', pincode: '' },
    permanentAddress: candidate.permanentAddress || { doorNo: '', street: '', village: '', district: '', pincode: '' },
    academic: (candidate as any).academic || {
      passingYear: '',
      boardName: '',
      resultType: 'Percentage',
      remarks: '',
      marks: { maths: '', hindi: '', english: '', science: '', social: '', percentage: '' }
    },
    subjects: candidate.subjects || []
  });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      await api.updateCandidate(candidate.id, info);
      setEditing(false);
      if (onUpdate) onUpdate();
      alert("Candidate info updated successfully!");
    } catch (err) {
      alert("Failed to update candidate.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('CRITICAL: Are you sure you want to delete this candidate profile permanently?')) {
      setDeleting(true);
      try {
        await api.deleteCandidate(candidate.id);
        if (onUpdate) onUpdate();
        if (onClose) onClose();
        alert("Candidate profile deleted permanently.");
      } catch (err) {
        alert("Failed to delete candidate.");
      } finally {
        setDeleting(false);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end gap-3">
         <button 
           disabled={deleting || saving}
           onClick={handleDelete}
           className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 transition-all shadow-sm ${deleting ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white'}`}
         >
            {deleting ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : <Trash2 size={14} />} 
            Delete Profile
         </button>
         <button 
           disabled={saving || deleting}
           onClick={() => editing ? handleUpdate() : setEditing(true)}
           className={`px-6 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 shadow-sm transition-all ${editing ? (saving ? 'bg-green-400 cursor-not-allowed text-white' : 'bg-green-600 text-white') : 'bg-amber-50 text-amber-600 border border-amber-100/50 hover:bg-amber-600 hover:text-white'}`}
         >
            {saving ? <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" /> : editing ? <Save size={14} /> : <Edit size={14} />}
            {editing ? 'Save Changes' : 'Edit Profile'}
         </button>
      </div>
      
            <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <InfoGroup label="Official Identity">
               <EditableInfoItem label="Registration No." value={info.registrationNumber} editing={editing} onChange={(v) => setInfo({...info, registrationNumber: v})} />
               <EditableInfoItem label="Full Name" value={info.name} editing={editing} onChange={(v) => setInfo({...info, name: v})} />
               <EditableInfoItem label="Mobile" value={info.mobile} editing={editing} onChange={(v) => setInfo({...info, mobile: v})} />
               <EditableInfoItem label="Email ID" value={info.email} editing={editing} onChange={(v) => setInfo({...info, email: v})} />
            </InfoGroup>

            <InfoGroup label="Personal Stats">
               <EditableInfoItem label="Father's Name" value={info.fatherName} editing={editing} onChange={(v) => setInfo({...info, fatherName: v})} />
               <EditableInfoItem label="Mother's Name" value={info.motherName} editing={editing} onChange={(v) => setInfo({...info, motherName: v})} />
               <EditableInfoItem label="Community" value={info.community || info.category} editing={editing} onChange={(v) => setInfo({...info, community: v, category: v})} />
               <EditableInfoItem label="Gender" value={info.gender || 'Male'} editing={editing} onChange={(v) => setInfo({...info, gender: v})} />
               <EditableInfoItem label="PWD Status" value={info.pwdStatus || (info.isPH ? 'Yes' : 'No')} editing={editing} onChange={(v) => setInfo({...info, pwdStatus: v})} />
               <EditableInfoItem label="D.O.B" value={info.dob} editing={editing} type="date" onChange={(v) => setInfo({...info, dob: v})} />
               <EditableInfoItem label="Registration Date" value={info.registrationDate} editing={editing} type="date" onChange={(v) => setInfo({...info, registrationDate: v})} />
               <EditableInfoItem label="Approval Date" value={info.approvalDate || ''} editing={editing} type="date" onChange={(v) => setInfo({...info, approvalDate: v})} />
            </InfoGroup>

            <InfoGroup label="Present Address">
               {editing ? (
                 <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                       <input 
                          placeholder="Door No / House No"
                          className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-blue-500"
                          value={info.presentAddress.doorNo}
                          onChange={(e) => setInfo({...info, presentAddress: {...info.presentAddress, doorNo: e.target.value}})}
                       />
                    </div>
                    <input 
                       placeholder="Street"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-blue-500"
                       value={info.presentAddress.street}
                       onChange={(e) => setInfo({...info, presentAddress: {...info.presentAddress, street: e.target.value}})}
                    />
                    <input 
                       placeholder="Village"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-blue-500"
                       value={info.presentAddress.village}
                       onChange={(e) => setInfo({...info, presentAddress: {...info.presentAddress, village: e.target.value}})}
                    />
                    <input 
                       placeholder="District"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-blue-500"
                       value={info.presentAddress.district}
                       onChange={(e) => setInfo({...info, presentAddress: {...info.presentAddress, district: e.target.value}})}
                    />
                    <input 
                       placeholder="Pincode"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-blue-500"
                       value={info.presentAddress.pincode}
                       onChange={(e) => setInfo({...info, presentAddress: {...info.presentAddress, pincode: e.target.value}})}
                    />
                 </div>
               ) : (
                  <p className="text-sm font-bold text-gray-600 italic leading-relaxed">
                    {info.presentAddress?.doorNo || ''}, {info.presentAddress?.street || ''}, {info.presentAddress?.village || ''}, {info.presentAddress?.district || ''}, {info.presentAddress?.pincode || ''}
                  </p>
               )}
            </InfoGroup>

            <InfoGroup label="Permanent Address">
               {editing ? (
                 <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                       <input 
                          placeholder="Door No / House No"
                          className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-[#3b82f6]"
                          value={info.permanentAddress.doorNo}
                          onChange={(e) => setInfo({...info, permanentAddress: {...info.permanentAddress, doorNo: e.target.value}})}
                       />
                    </div>
                    <input 
                       placeholder="Street"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-[#3b82f6]"
                       value={info.permanentAddress.street}
                       onChange={(e) => setInfo({...info, permanentAddress: {...info.permanentAddress, street: e.target.value}})}
                    />
                    <input 
                       placeholder="Village"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-[#3b82f6]"
                       value={info.permanentAddress.village}
                       onChange={(e) => setInfo({...info, permanentAddress: {...info.permanentAddress, village: e.target.value}})}
                    />
                    <input 
                       placeholder="District"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-[#3b82f6]"
                       value={info.permanentAddress.district}
                       onChange={(e) => setInfo({...info, permanentAddress: {...info.permanentAddress, district: e.target.value}})}
                    />
                    <input 
                       placeholder="Pincode"
                       className="w-full bg-white border border-gray-200 rounded-xl p-2 text-xs font-bold outline-none focus:border-[#3b82f6]"
                       value={info.permanentAddress.pincode}
                       onChange={(e) => setInfo({...info, permanentAddress: {...info.permanentAddress, pincode: e.target.value}})}
                    />
                 </div>
               ) : (
                  <p className="text-sm font-bold text-gray-600 italic leading-relaxed">
                    {info.permanentAddress?.doorNo || ''}, {info.permanentAddress?.street || ''}, {info.permanentAddress?.village || ''}, {info.permanentAddress?.district || ''}, {info.permanentAddress?.pincode || ''}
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

            <InfoGroup label="Academic Marks">
              {info.subjects && info.subjects.length > 0 ? (
                <div className="space-y-3">
                  {info.subjects.map((s: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-center bg-white border border-gray-100 p-2.5 rounded-xl">
                      <span className="text-[10px] font-black uppercase text-gray-400 block">{s.name}:</span>
                      {editing ? (
                        <input 
                          type="text"
                          className="w-20 bg-gray-50 border border-gray-250 rounded-lg p-1 text-xs font-semibold text-right outline-none focus:border-[#3b82f6]"
                          value={s.marks}
                          onChange={(e) => {
                            const updatedSubjects = [...info.subjects];
                            updatedSubjects[idx] = { ...s, marks: e.target.value };
                            setInfo({ ...info, subjects: updatedSubjects });
                          }}
                        />
                      ) : (
                        <span className="text-xs font-black text-gray-800">{s.marks}</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : info.academic && info.academic.marks ? (
                <div className="space-y-3">
                  {Object.keys(info.academic.marks).map((subjectKey) => (
                    <div key={subjectKey} className="flex justify-between items-center bg-white border border-gray-100 p-2.5 rounded-xl">
                      <span className="text-[10px] font-black uppercase text-gray-400 block">{subjectKey}:</span>
                      {editing ? (
                        <input 
                          type="text"
                          className="w-20 bg-gray-50 border border-gray-250 rounded-lg p-1.5 text-xs font-semibold text-right outline-none focus:border-[#3b82f6]"
                          value={info.academic.marks[subjectKey]}
                          onChange={(e) => {
                            const updatedMarks = { ...info.academic.marks, [subjectKey]: e.target.value };
                            setInfo({ ...info, academic: { ...info.academic, marks: updatedMarks } });
                          }}
                        />
                      ) : (
                        <span className="text-sm font-bold text-gray-800">{info.academic.marks[subjectKey]}</span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs font-bold text-gray-400">No marks specified.</p>
              )}
            </InfoGroup>

            <InfoGroup label="General Status">
               <EditableInfoItem label="Can Ride Bicycle" value={info.canRideBicycle || 'No'} editing={editing} onChange={(v) => setInfo({...info, canRideBicycle: v})} />
               <EditableInfoItem label="Whether Employed" value={info.isEmployed || 'No'} editing={editing} onChange={(v) => setInfo({...info, isEmployed: v})} />
               <EditableInfoItem label="NOC Available" value={info.isNocAvailable || 'No'} editing={editing} onChange={(v) => setInfo({...info, isNocAvailable: v})} />
            </InfoGroup>

            <InfoGroup label="Preferences & Divisions">
               <EditableInfoItem label="Post Preference" value={info.postPreference || ''} editing={editing} onChange={(v) => setInfo({...info, postPreference: v})} />
               <EditableInfoItem label="Verification Division" value={info.verificationDivision || ''} editing={editing} onChange={(v) => setInfo({...info, verificationDivision: v})} />
            </InfoGroup>

            <InfoGroup label="Official Photos">
               <div className="flex gap-4">
                  <div className="space-y-2">
                     <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest text-center">Snapshot</p>
                     <div className="w-32 h-40 bg-gray-100 rounded-2xl overflow-hidden border-2 border-white shadow-sm flex items-center justify-center">
                        {info.photo ? <img src={info.photo} className="w-full h-full object-cover" /> : <Users className="text-gray-200" size={32} />}
                     </div>
                  </div>
                  <div className="space-y-2 mt-auto">
                     <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest text-center">Digital Sig</p>
                     <div className="w-32 h-16 bg-gray-100 rounded-2xl overflow-hidden border-2 border-white shadow-sm flex items-center justify-center">
                        {info.signature ? <img src={info.signature} className="w-full h-full object-cover" /> : <Edit size={24} className="text-gray-200" />}
                     </div>
                  </div>
               </div>
            </InfoGroup>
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
  const allForms = [
    { label: "Application Form", value: candidate.applicationFormUrl },
    { label: "Attestation Form", value: candidate.attestationFormUrl },
    { label: "Character Certificate", value: candidate.characterCertUrl },
    { label: "Identity Certificate", value: candidate.identityCertUrl },
    { label: "Medical Certificate", value: candidate.medicalCertUrl },
    { label: "Fee Slips", value: candidate.feeSlipsUrl },
  ].filter(f => f.value);

  return (
    <div className="space-y-12">
      {/* ACTION HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-10 rounded-[2.5rem] text-white shadow-xl shadow-blue-900/10 mb-8">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-3">
               <div className="bg-white/20 w-fit px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">Admin Workspace</div>
               <h3 className="text-3xl font-black uppercase tracking-tighter leading-none">Document Repository</h3>
               <p className="text-blue-100 font-bold text-[11px] uppercase tracking-widest max-w-md">Manage official forms and additional enclosures for {candidate.name}.</p>
            </div>
            <label className="bg-white text-blue-600 px-10 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 cursor-pointer shadow-2xl hover:scale-105 transition-all active:scale-95">
               <Plus size={20} strokeWidth={3} /> Upload New Batch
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
      </div>

      {/* UPLOAD FORM GRID */}
      <div className="space-y-6">
         <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-2">MANDATORY OFFICIAL FORMS</h4>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <UploadButton label="Application Form" value={candidate.applicationFormUrl} onUpload={(url) => api.updateCandidate(candidate.id, { applicationFormUrl: url }).then(onUpdate)} />
           <UploadButton label="Attestation Form" value={candidate.attestationFormUrl} onUpload={(url) => api.updateCandidate(candidate.id, { attestationFormUrl: url }).then(onUpdate)} />
           <UploadButton label="Character Certificate" value={candidate.characterCertUrl} onUpload={(url) => api.updateCandidate(candidate.id, { characterCertUrl: url }).then(onUpdate)} />
           <UploadButton label="Identity Certificate" value={candidate.identityCertUrl} onUpload={(url) => api.updateCandidate(candidate.id, { identityCertUrl: url }).then(onUpdate)} />
           <UploadButton label="Medical Certificate" value={candidate.medicalCertUrl} onUpload={(url) => api.updateCandidate(candidate.id, { medicalCertUrl: url }).then(onUpdate)} />
           <UploadButton label="Fee Slips" value={candidate.feeSlipsUrl} onUpload={(url) => api.updateCandidate(candidate.id, { feeSlipsUrl: url }).then(onUpdate)} />
         </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mt-12">
         {/* ADDITIONAL DOCUMENTS LIST */}
         <div className="space-y-6">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-2">SUPPLEMENTARY ENCLOSURES</h4>
            <div className="bg-gray-50/50 rounded-3xl border border-gray-100 p-8 min-h-[400px]">
               <div className="flex flex-col gap-4">
                  {(candidate.otherDocuments || []).map((doc, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5 transition-all">
                       <div className="flex items-center gap-4 overflow-hidden">
                          <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-red-500 group-hover:bg-red-50 transition-colors">
                             <FileText size={20} />
                          </div>
                          <div className="overflow-hidden">
                             <p className="text-xs font-black text-gray-900 uppercase tracking-tight truncate">{doc.name}</p>
                             <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">PDF Document • Digital Upload</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-2">
                          <a 
                            href={doc.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="p-3 text-blue-500 hover:bg-blue-50 rounded-xl transition-all"
                          >
                             <ExternalLink size={18} />
                          </a>
                          <button 
                            onClick={async () => {
                              if (window.confirm("Delete this document?")) {
                                const filtered = candidate.otherDocuments?.filter((_, i) => i !== idx);
                                await api.updateCandidate(candidate.id, { otherDocuments: filtered });
                                onUpdate();
                              }
                            }}
                            className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                          >
                             <Trash2 size={18} />
                          </button>
                       </div>
                    </div>
                  ))}
                  {(candidate.otherDocuments || []).length === 0 && (
                    <div className="text-center py-20 opacity-20">
                       <Files size={64} className="mx-auto mb-4" />
                       <p className="text-sm font-black uppercase tracking-widest">No extra docs</p>
                    </div>
                  )}
               </div>
            </div>
         </div>

         {/* MASTER REPOSITORY VIEW */}
         <div className="space-y-6">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-2">CONSOLIDATED REPOSITORY</h4>
            <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
               <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex items-center justify-between">
                  <span className="text-[10px] font-black text-gray-900 uppercase tracking-widest">Official Status Check</span>
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                     <span className="text-[8px] font-black text-green-600 uppercase">Live Access</span>
                  </div>
               </div>
               <div className="divide-y divide-gray-50 max-h-[600px] overflow-y-auto">
                  {allForms.map((f, i) => (
                    <div key={i} className="p-6 flex items-center justify-between group hover:bg-blue-50/30 transition-colors">
                       <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-[10px] font-black text-gray-400 group-hover:bg-white group-hover:text-blue-600 transition-all shadow-sm">
                             {i + 1}
                          </div>
                          <div>
                             <p className="text-xs font-black text-gray-800 uppercase tracking-tight">{f.label}</p>
                             <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Official Form</p>
                          </div>
                       </div>
                       <a 
                         href={f.value} 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="flex items-center gap-2 text-blue-600 px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                       >
                          View <ExternalLink size={12} />
                       </a>
                    </div>
                  ))}
                  {allForms.length === 0 && (
                     <div className="p-20 text-center opacity-30">
                        <FileText size={40} className="mx-auto mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest">No official forms uploaded</p>
                     </div>
                  )}
               </div>
            </div>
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

  const handleDeleteVacancy = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this vacancy?')) {
      try {
        await api.deleteVacancy(id);
        onUpdate();
      } catch (err) {
        alert('Failed to delete vacancy');
      }
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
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
                <FormSelect 
                  label="Division" 
                  options={DIVISIONS} 
                  value={newVacancy.division} 
                  onChange={(v: string) => setNewVacancy({...newVacancy, division: v})} 
                />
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
                           <div className="flex items-center justify-end gap-3">
                              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${v.isVacant ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                 {v.isVacant ? 'Vacant' : 'Filled'}
                              </span>
                              <button onClick={() => handleDeleteVacancy(v.id)} className="p-2 text-red-400 hover:text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-all">
                                <Trash2 size={14} />
                              </button>
                           </div>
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
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  
  const filtered = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.registrationNumber.includes(searchTerm)
  );

  const handleUpdateFee = async (id: string, status: 'Paid' | 'Unpaid') => {
    setUpdatingId(id + '-' + status);
    try {
      await api.updateCandidate(id, { feeStatus: status });
      onUpdate();
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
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
                                 {c.feeStatus || 'Unpaid'}
                              </span>
                           </td>
                           <td className="px-8 py-6 text-right">
                              <div className="flex justify-end gap-2">
                                <button 
                                  disabled={updatingId?.startsWith(c.id)}
                                  onClick={() => handleUpdateFee(c.id, 'Paid')}
                                  title="Change to Paid"
                                  className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border shadow-sm flex items-center gap-2 ${c.feeStatus === 'Paid' ? 'bg-green-600 text-white border-green-600' : 'bg-green-50 text-green-600 border-green-100/50 hover:bg-green-600 hover:text-white'}`}
                                >
                                  {updatingId === c.id + '-Paid' && <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />}
                                  Paid
                                </button>
                                <button 
                                  disabled={updatingId?.startsWith(c.id)}
                                  onClick={() => handleUpdateFee(c.id, 'Unpaid')}
                                  title="Change to Unpaid"
                                  className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border shadow-sm flex items-center gap-2 ${c.feeStatus === 'Unpaid' ? 'bg-red-600 text-white border-red-600' : 'bg-red-50 text-red-600 border-red-100/50 hover:bg-red-600 hover:text-white'}`}
                                >
                                  {updatingId === c.id + '-Unpaid' && <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />}
                                  Unpaid
                                </button>
                              </div>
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

function DocumentManager({ candidates, onUpdate }: { candidates: Candidate[], onUpdate: () => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [uploading, setUploading] = useState<string | null>(null);
  
  const selectedCandidate = candidates.find(c => c.id === selectedId);
  const filtered = candidates.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.registrationNumber.includes(searchTerm)
  );

  const docList = [
    "Application Form", "Attestation Form", "Character Certificate", "Identity Certificate", 
    "Medical Certificate", "Fee Slip", "10th Marks Memo", "12th Marks Memo", 
    "Aadhaar Card", "PAN Card", "Community Certificate", "Domicile Certificate", 
    "Income Certificate", "Computer Certificate", "Disability Certificate", 
    "EWS Certificate", "Experience Letter"
  ];

  const handleUpload = async (docName: string, dataUrl: string) => {
    if (!selectedCandidate) return;
    setUploading(docName);
    try {
      const updates: any = {};
      const fieldMap: { [key: string]: string } = {
        "Application Form": "applicationFormUrl",
        "Attestation Form": "attestationFormUrl",
        "Character Certificate": "characterCertUrl",
        "Identity Certificate": "identityCertUrl",
        "Medical Certificate": "medicalCertUrl",
        "Fee Slip": "feeSlipsUrl",
      };

      if (fieldMap[docName]) {
        updates[fieldMap[docName]] = dataUrl;
      } else {
        updates.documents = { ...(selectedCandidate.documents || {}), [docName]: dataUrl };
      }

      await api.updateCandidate(selectedCandidate.id, updates);
      
      // Force update the reference so UI feels instant
      if (fieldMap[docName]) (selectedCandidate as any)[fieldMap[docName]] = dataUrl;
      else selectedCandidate.documents = { ...(selectedCandidate.documents || {}), [docName]: dataUrl };
      
      onUpdate();
    } catch (error) {
      console.error(error);
      alert("Upload failed. Please try again.");
    } finally {
      setUploading(null);
    }
  };

  const isUploaded = (docName: string) => {
    if (!selectedCandidate) return false;
    const fieldMap: { [key: string]: string } = {
      "Application Form": "applicationFormUrl",
      "Attestation Form": "attestationFormUrl",
      "Character Certificate": "characterCertUrl",
      "Identity Certificate": "identityCertUrl",
      "Medical Certificate": "medicalCertUrl",
      "Fee Slip": "feeSlipsUrl",
    };
    if (fieldMap[docName]) {
      return !!(selectedCandidate as any)[fieldMap[docName]];
    }
    return !!(selectedCandidate.documents?.[docName]);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
       <div className="space-y-2">
          <div className="flex items-center gap-3">
             <FileCheck size={28} className="text-blue-700" strokeWidth={2.5} />
             <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Document Management</h2>
          </div>
          <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest ml-10">Upload and manage candidate documents ({docList.length} types). Re-upload allowed at any time.</p>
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
                  {docList.map((docName) => (
                    <div key={docName} className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 space-y-5 hover:border-blue-200 transition-all group">
                       <div className="flex items-center justify-between">
                          <div className="p-2 bg-white rounded-lg shadow-sm">
                             <FileText size={18} className={isUploaded(docName) ? "text-green-600" : "text-gray-400"} />
                          </div>
                          {isUploaded(docName) ? (
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded text-[9px] font-black uppercase flex items-center gap-1">
                              <Check size={10} /> Uploaded
                            </span>
                          ) : (
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded text-[9px] font-black uppercase">Pending</span>
                          )}
                       </div>
                       <div className="space-y-1">
                          <p className="text-[11px] font-black text-gray-800 uppercase tracking-widest">{docName}</p>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Required for verification</p>
                       </div>
                       
                       <div className="relative">
                          <button 
                            disabled={uploading === docName}
                            className={`w-full bg-white border border-gray-200 py-3 rounded-xl shadow-sm text-blue-600 text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all ${uploading === docName ? 'opacity-50 cursor-not-allowed' : ''}`}
                          >
                             {uploading === docName && <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />}
                             {uploading === docName ? "Processing..." : isUploaded(docName) ? "Update Doc" : "Upload Doc"}
                          </button>
                          <input 
                            type="file" 
                            accept="application/pdf,image/*"
                            className="absolute inset-0 opacity-0 cursor-pointer" 
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => handleUpload(docName, reader.result as string);
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                       </div>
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-full mx-auto pb-20">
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

