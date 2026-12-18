import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GovernmentHeader } from '../../components/GovernmentHeader';
import { Footer } from '../../components/Footer';
import { 
  User, 
  FileText, 
  CheckCircle, 
  History, 
  LogOut, 
  LayoutDashboard,
  Shield,
  CreditCard,
  Download,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { api } from '../../lib/api';
import { Candidate } from '../../types';

export default function CandidateDashboard() {
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const email = localStorage.getItem('userEmail');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'status' | 'forms'>('dashboard');

  const openInNewTab = (dataUrl: string) => {
    try {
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
    } catch (e) {
      console.error("New tab fall-through", e);
      // Fallback for simple data URLs if compatible
      const newTab = window.open();
      if (newTab) {
        newTab.document.write(`<iframe src="${dataUrl}" style="width:100%; height:100%; border:none;"></iframe>`);
      }
    }
  };

  useEffect(() => {
    if (!email) {
      navigate('/candidate/login');
      return;
    }
    
    api.getCandidateByEmail(email).then(found => {
      if (found) {
        setCandidate(found);
      }
      setLoading(false);
    });
  }, [email, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const downloadFile = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  };

  if (loading) return <div className="flex items-center justify-center h-screen">Loading Portal...</div>;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="animate-fade-in">
            {/* Top Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-black text-gray-900 leading-tight">
                  Welcome, <span className="text-[#D41B2C]">{candidate?.name || 'Candidate'}</span>
                </h1>
                <p className="text-gray-400 font-bold uppercase text-[9px] tracking-widest mt-0.5">
                  Registration ID: {candidate?.registrationNumber || 'Pending Assignment'}
                </p>
              </div>
              <div className="bg-[#FFD700] px-4 py-3 rounded-xl flex items-center gap-3 shadow-sm scale-95 origin-right">
                <div className="bg-white/40 p-1.5 rounded-lg text-[#D41B2C]">
                  <Shield size={16} />
                </div>
                <div>
                  <p className="text-[8px] font-black uppercase text-[#D41B2C]/60 leading-none">Verification Status</p>
                  <p className="text-xs font-black text-[#D41B2C] uppercase mt-0.5">
                    {candidate?.status || 'NOT SUBMITTED'}
                    {candidate?.status === 'Approved' && candidate?.approvalDate && ` (${candidate.approvalDate})`}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <DashboardCard 
                  icon={Shield} 
                  title="Apply Online" 
                  desc="Fill your application form for active cycles."
                  color="bg-blue-600"
                  onClick={() => alert("Online Engagement for Special Drive (January 2026) is currently closed for new registrations.")}
               />
               <DashboardCard 
                  icon={History} 
                  title="Application Status" 
                  desc="Check progress of your document verification."
                  color="bg-orange-500"
                  onClick={() => setActiveTab('status')}
                  hasAction
               />
               <DashboardCard 
                  icon={FileText} 
                  title="Application Form" 
                  desc="View or print your official registration details."
                  color="bg-green-600"
                  onClick={() => {
                    if (candidate?.applicationFormUrl) {
                      openInNewTab(candidate.applicationFormUrl);
                    } else {
                      navigate('/candidate/application-view');
                    }
                  }}
                  hasAction
               />
               <DashboardCard 
                  icon={User} 
                  title="View Profile" 
                  desc="Check your personal and contact details."
                  color="bg-indigo-600"
                  onClick={() => setActiveTab('profile')}
               />
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="animate-fade-in bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-6 border-b pb-3">Personal Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <ProfileItem label="Full Name" value={candidate?.name} />
              <ProfileItem label="Registration Number" value={candidate?.registrationNumber} />
              <ProfileItem label="Email Address" value={candidate?.email} />
              <ProfileItem label="Mobile Number" value={candidate?.mobile} />
              <ProfileItem label="Father's Name" value={candidate?.fatherName} />
              <ProfileItem label="Gender" value={candidate?.gender} />
              <ProfileItem label="Category" value={candidate?.category} />
              <ProfileItem label="Date of Birth" value={candidate?.dob} />
            </div>
            <div className="mt-10 p-5 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-4">
              <AlertCircle size={18} className="text-blue-600 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-blue-900 uppercase tracking-widest mb-0.5">Profile Modification Lock</p>
                <p className="text-blue-700/70 text-[10px] font-medium leading-relaxed">Your profile details are currently locked for editing during the document verification phase. If you notice any discrepancy, please contact the Inspector of Posts (Admin) immediately.</p>
              </div>
            </div>
          </div>
        );
      case 'status':
        return (
          <div className="animate-fade-in bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-6 border-b pb-3">Tracking Application Status</h2>
            <div className="space-y-6 max-w-2xl">
              <StatusStep active title="Registration Completed" date={candidate?.registrationDate} desc="Initial data submission saved in Central Server." />
              <StatusStep 
                active={candidate?.feeStatus === 'Paid'} 
                current={candidate?.feeStatus === 'Unpaid' || !candidate?.feeStatus}
                title="Fee Payment" 
                date={candidate?.feeStatus === 'Paid' ? candidate?.registrationDate : undefined}
                desc={candidate?.feeStatus === 'Paid' ? "Application processing fee successfully realized." : "Processing fee payment is pending realization."} 
              />
              <StatusStep 
                active={candidate?.status !== 'PENDING'} 
                current={candidate?.status === 'PENDING'}
                title="Document Verification" 
                desc={`Phase 1 verification by ${candidate?.verificationDivision} Division.`} 
              />
              <StatusStep 
                active={candidate?.status === 'Approved'} 
                current={false}
                title="Final Approval" 
                date={candidate?.approvalDate || undefined}
                desc={candidate?.approvalDate ? `Application Approved on ${candidate.approvalDate}. Appointment letter generated.` : "Appointment letter generation and circle allocation."} 
              />
            </div>
          </div>
        );
      case 'forms':
        return (
          <div className="animate-fade-in bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <h2 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-6 border-b pb-3">DOCUMENTS</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormCard 
                title="Application Form" 
                desc="Main registration form with your photo and signature."
                available={true}
                onView={() => candidate?.applicationFormUrl ? openInNewTab(candidate.applicationFormUrl) : navigate('/candidate/application-view')}
                onDownload={() => candidate?.applicationFormUrl ? downloadFile(candidate.applicationFormUrl, 'ApplicationForm.pdf') : navigate('/candidate/application-view')}
              />
              <FormCard 
                title="Attestation Form" 
                desc="Official attestation document signed by authorities."
                available={!!candidate?.attestationFormUrl}
                onView={() => candidate?.attestationFormUrl && openInNewTab(candidate.attestationFormUrl)}
                onDownload={() => candidate?.attestationFormUrl && downloadFile(candidate.attestationFormUrl, 'AttestationForm.pdf')}
              />
              <FormCard 
                title="Character Certificate" 
                desc="Verified character certificate from relevant department."
                available={!!candidate?.characterCertUrl}
                onView={() => candidate?.characterCertUrl && openInNewTab(candidate.characterCertUrl)}
                onDownload={() => candidate?.characterCertUrl && downloadFile(candidate.characterCertUrl, 'CharacterCertificate.pdf')}
              />
              <FormCard 
                title="Identity Certificate" 
                desc="Proof of identity verified by the Regional Office."
                available={!!candidate?.identityCertUrl}
                onView={() => candidate?.identityCertUrl && openInNewTab(candidate.identityCertUrl)}
                onDownload={() => candidate?.identityCertUrl && downloadFile(candidate.identityCertUrl, 'IdentityCertificate.pdf')}
              />
              <FormCard 
                title="Medical Certificate" 
                desc="Fitness certificate submitted during verification."
                available={!!candidate?.medicalCertUrl}
                onView={() => candidate?.medicalCertUrl && openInNewTab(candidate.medicalCertUrl)}
                onDownload={() => candidate?.medicalCertUrl && downloadFile(candidate.medicalCertUrl, 'MedicalCertificate.pdf')}
              />
              <FormCard 
                title="Fee Slips" 
                desc="Consolidated fee payment slips for your registration."
                available={!!candidate?.feeSlipsUrl}
                onView={() => candidate?.feeSlipsUrl && openInNewTab(candidate.feeSlipsUrl)}
                onDownload={() => candidate?.feeSlipsUrl && downloadFile(candidate.feeSlipsUrl, 'FeeSlips.pdf')}
              />
            </div>


            {(candidate?.otherDocuments && candidate.otherDocuments.length > 0 || (candidate?.documents && Object.keys(candidate.documents).length > 0)) && (
              <div className="mt-12">
                <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight mb-6">Additional Submitted Documents</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {candidate?.otherDocuments?.map((doc, idx) => (
                    <FormCard 
                      key={`extra-doc-${idx}`}
                      title={doc.name}
                      desc="Extra form submitted during the special drive."
                      available={true}
                      onView={() => openInNewTab(doc.url)}
                      onDownload={() => downloadFile(doc.url, doc.name)}
                    />
                  ))}
                  {candidate?.documents && Object.entries(candidate.documents as Record<string, string>).map(([name, url], idx) => (
                    <FormCard 
                      key={`map-doc-${idx}`}
                      title={name}
                      desc="Mandatory document uploaded during registration."
                      available={true}
                      onView={() => openInNewTab(url as string)}
                      onDownload={() => downloadFile(url as string, `${name.replace(/\s+/g, '_')}.pdf`)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <GovernmentHeader />
      
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden bg-white border-b border-gray-100 p-4 flex items-center justify-between shadow-sm sticky top-0 z-[70]">
        <div className="flex items-center gap-3">
          <div className="bg-[#D41B2C] text-white p-1.5 rounded-lg">
            <LayoutDashboard size={18} strokeWidth={2.5} />
          </div>
          <h2 className="font-black text-gray-800 uppercase tracking-tighter text-xs">Menu Panel</h2>
        </div>
        <button 
          onClick={() => {
            const sidebar = document.getElementById('candidate-sidebar');
            sidebar?.classList.toggle('hidden');
          }}
          className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <div className="flex flex-col gap-1 w-6">
            <div className="h-0.5 w-full bg-gray-600 rounded-full" />
            <div className="h-0.5 w-full bg-gray-600 rounded-full" />
            <div className="h-0.5 w-full bg-gray-600 rounded-full" />
          </div>
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Dashboard Sidebar */}
        <aside 
          id="candidate-sidebar"
          className="w-full lg:w-64 bg-white border-r border-gray-100 hidden lg:flex flex-col absolute lg:relative inset-0 lg:inset-auto z-[65] lg:z-auto"
        >
          <div className="p-6">
            <div className="hidden lg:flex items-center gap-3 mb-8">
              <div className="bg-[#D41B2C] text-white p-1.5 rounded-lg ring-4 ring-[#D41B2C]/5">
                <LayoutDashboard size={18} strokeWidth={2.5} />
              </div>
              <h2 className="font-black text-gray-800 uppercase tracking-tighter text-sm">CANDIDATE PANEL</h2>
            </div>
            
            <nav className="space-y-1.5">
              <SidebarLink active={activeTab === 'dashboard'} icon={LayoutDashboard} label="Dashboard" onClick={() => { setActiveTab('dashboard'); document.getElementById('candidate-sidebar')?.classList.add('hidden'); }} />
              <SidebarLink active={activeTab === 'profile'} icon={User} label="My Profile" onClick={() => { setActiveTab('profile'); document.getElementById('candidate-sidebar')?.classList.add('hidden'); }} />
              <SidebarLink active={activeTab === 'status'} icon={CheckCircle} label="Application Status" onClick={() => { setActiveTab('status'); document.getElementById('candidate-sidebar')?.classList.add('hidden'); }} />
              <SidebarLink active={activeTab === 'forms'} icon={FileText} label="DOCUMENTS" onClick={() => { setActiveTab('forms'); document.getElementById('candidate-sidebar')?.classList.add('hidden'); }} />
            </nav>
          </div>
          
          <div className="mt-auto p-6 border-t border-gray-50">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 text-red-600 font-bold hover:bg-red-50 w-full p-3.5 rounded-xl transition-all text-xs"
            >
              <LogOut size={18} strokeWidth={2.5} /> Sign Out
            </button>
          </div>
        </aside>

        {/* Content View */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-full mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      <Footer showStats={false} variant="transparent" compact={true} />
    </div>
  );
}

function SidebarLink({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl font-black text-[11px] uppercase tracking-wide transition-all ${
      active 
        ? 'bg-[#D41B2C] text-white shadow-lg shadow-[#D41B2C]/20' 
        : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
    }`}>
      <Icon size={16} strokeWidth={2.5} /> {label}
    </button>
  );
}

function ProfileItem({ label, value }: { label: string, value: any }) {
  return (
    <div className="space-y-0.5">
      <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">{label}</p>
      <p className="text-sm font-black text-gray-800">{value || 'N/A'}</p>
    </div>
  );
}

function StatusStep({ active, current, title, desc, date }: { active: boolean, current?: boolean, title: string, desc: string, date?: string }) {
  return (
    <div className="flex gap-5 items-start relative pb-6 last:pb-0">
      <div className="absolute left-[9px] top-5 bottom-0 w-px bg-gray-100" />
      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 z-10 ${
        active ? 'bg-green-500 shadow-lg shadow-green-200' : 
        current ? 'bg-blue-600 ring-4 ring-blue-50' : 'bg-gray-200'
      }`}>
        {active && <CheckCircle size={12} className="text-white" />}
      </div>
      <div>
        <div className="flex items-center gap-2.5">
          <h4 className={`text-[11px] font-black uppercase tracking-tight ${active ? 'text-gray-900' : 'text-gray-400'}`}>{title}</h4>
          {date && <span className="text-[8px] font-black bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded-full">{date}</span>}
        </div>
        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">{desc}</p>
      </div>
    </div>
  );
}

const FormCard: React.FC<{ title: string, desc: string, available: boolean, onDownload?: () => void, onView?: () => void }> = ({ title, desc, available, onDownload, onView }) => {
  return (
    <div className={`p-5 rounded-2xl border transition-all ${available ? 'border-gray-100 bg-gray-50/30 shadow-sm' : 'border-gray-50 opacity-60'}`}>
      <div className="flex justify-between items-start mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${available ? 'bg-[#D41B2C] text-white' : 'bg-gray-200 text-gray-400'}`}>
          <FileText size={20} />
        </div>
        {available ? (
          <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest">Available</span>
        ) : (
          <span className="bg-gray-100 text-gray-400 px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest">Pending</span>
        )}
      </div>
      <h4 className="text-sm font-black text-gray-900 uppercase tracking-tight leading-tight">{title}</h4>
      <p className="text-gray-400 text-[9px] font-bold uppercase tracking-widest mt-1.5 mb-4 leading-relaxed">{desc}</p>
      
      {available && (
        <div className="flex items-center gap-4">
          <button 
            onClick={onView}
            className="flex items-center gap-1.5 text-blue-600 font-black text-[9px] uppercase tracking-widest group"
          >
            View <ChevronRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={onDownload}
            className="flex items-center gap-1.5 text-[#D41B2C] font-black text-[9px] uppercase tracking-widest group"
          >
            Download <Download size={12} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      )}
    </div>
  );
}

function DashboardCard({ icon: Icon, title, desc, color, hasAction = false, onClick }: any) {
  return (
    <div 
      onClick={onClick}
      className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:shadow-xl transition-all cursor-pointer overflow-hidden relative"
    >
      <div className={`w-12 h-12 rounded-xl ${color} text-white flex items-center justify-center mb-4 shadow-lg transform group-hover:scale-105 transition-transform`}>
         <Icon size={20} />
      </div>
      <h3 className="text-base font-black text-gray-800 mb-1.5 uppercase tracking-tight">{title}</h3>
      <p className="text-[11px] text-gray-400 font-bold uppercase leading-relaxed tracking-wide">{desc}</p>
      
      {hasAction && (
        <div className="mt-4 flex items-center gap-2 text-[#D41B2C] font-black text-[9px] uppercase tracking-widest">
           View Now <ChevronRight size={12} />
        </div>
      )}
      
      {/* Decorative gradient */}
      <div className={`absolute -right-4 -bottom-4 w-16 h-16 rounded-full ${color} opacity-0 group-hover:opacity-10 transition-opacity`} />
    </div>
  );
}
