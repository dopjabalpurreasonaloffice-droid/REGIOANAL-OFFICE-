import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GovernmentHeader } from '../../components/GovernmentHeader';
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
  ChevronRight,
  X
} from 'lucide-react';
import { api } from '../../lib/api';
import { Candidate } from '../../types';

export default function CandidateDashboard() {
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const email = localStorage.getItem('userEmail');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'status' | 'forms' | 'payment'>('dashboard');
  const [previewPdf, setPreviewPdf] = useState<string | null>(null);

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
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-black text-gray-900 leading-tight">
                  Welcome, <span className="text-[#D41B2C]">{candidate?.name || 'Candidate'}</span>
                </h1>
                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">
                  Registration ID: {candidate?.registrationNumber || 'Pending Assignment'}
                </p>
              </div>
              <div className="bg-[#FFD700] p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="bg-white/40 p-2 rounded-xl text-[#D41B2C]">
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-[#D41B2C]/60">Verification Status</p>
                  <p className="text-sm font-black text-[#D41B2C] uppercase">{candidate?.status || 'NOT SUBMITTED'}</p>
                </div>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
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
                  desc="Download your submitted application PDF."
                  color={candidate?.applicationFormUrl ? "bg-green-600" : "bg-gray-400"}
                  hasAction={!!candidate?.applicationFormUrl}
                  onClick={() => {
                    if (candidate?.applicationFormUrl) {
                      const link = document.createElement('a');
                      link.href = candidate.applicationFormUrl;
                      link.download = `ApplicationForm_${candidate.registrationNumber}.pdf`;
                      link.click();
                    } else {
                      alert("Your official application form has not been uploaded by the Regional Office yet.");
                    }
                  }}
               />
               <DashboardCard 
                  icon={User} 
                  title="View Profile" 
                  desc="Check your personal and contact details."
                  color="bg-indigo-600"
                  onClick={() => setActiveTab('profile')}
               />
            </div>

            {/* Recent Updates */}
            <div id="recent-applications" className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
               <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/10">
                  <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight">Recent Applications</h3>
                  <div className="bg-gray-100 text-gray-400 px-4 py-1.5 rounded-full text-[10px] font-black">
                    MAX 5 ENTRIES
                  </div>
               </div>
               
               <div className="p-8">
                  {!candidate ? (
                    <div className="text-center py-20">
                      <div className="bg-red-50 text-[#D41B2C] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertCircle size={40} />
                      </div>
                      <h4 className="text-xl font-bold text-gray-800">No Applications Found</h4>
                      <p className="text-gray-400 mt-2 max-w-sm mx-auto">
                        You have not been registered by the Regional Office yet. Please contact your Inspector of Posts.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                       <table className="w-full text-left">
                          <thead>
                             <tr className="text-[10px] font-black uppercase text-gray-400 border-b border-gray-50">
                                <th className="pb-4 px-4">Cycle</th>
                                <th className="pb-4 px-4">Post Applied</th>
                                <th className="pb-4 px-4">Status</th>
                                <th className="pb-4 px-4">Download</th>
                             </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-50">
                             <tr className="group hover:bg-gray-50 transition-all">
                                <td className="py-6 px-4">
                                   <p className="font-bold text-gray-800">Special Drive Sch-3</p>
                                   <p className="text-[10px] text-gray-400 font-bold uppercase italic">January 2026</p>
                                </td>
                                <td className="py-6 px-4">
                                   <p className="font-bold text-gray-800">BPM</p>
                                   <p className="text-[10px] text-gray-400 font-bold uppercase">{candidate.verificationDivision} DIV</p>
                                </td>
                                <td className="py-6 px-4 text-center">
                                   <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase ${
                                     candidate.status === 'Approved' ? 'bg-green-100 text-green-700' :
                                     candidate.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                                   }`}>
                                     {candidate.status}
                                   </span>
                                </td>
                                <td className="py-6 px-4">
                                    {candidate.applicationFormUrl ? (
                                      <a 
                                        href={candidate.applicationFormUrl} 
                                        className="flex items-center gap-2 text-blue-600 font-black text-xs hover:underline uppercase tracking-widest"
                                        download={`ApplicationForm_${candidate.registrationNumber}.pdf`}
                                      >
                                         <Download size={14} /> PDF FORM
                                      </a>
                                    ) : (
                                      <span className="text-gray-400 text-[10px] font-bold uppercase">Not Available</span>
                                    )}
                                </td>
                             </tr>
                          </tbody>
                       </table>
                    </div>
                  )}
               </div>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="animate-fade-in bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-8 border-b pb-4">Personal Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ProfileItem label="Full Name" value={candidate?.name} />
              <ProfileItem label="Registration Number" value={candidate?.registrationNumber} />
              <ProfileItem label="Email Address" value={candidate?.email} />
              <ProfileItem label="Mobile Number" value={candidate?.mobile} />
              <ProfileItem label="Father's Name" value={candidate?.fatherName} />
              <ProfileItem label="Gender" value={candidate?.gender} />
              <ProfileItem label="Category" value={candidate?.category} />
              <ProfileItem label="Date of Birth" value={candidate?.dob} />
            </div>
            <div className="mt-12 p-6 bg-blue-50 rounded-2xl border border-blue-100 flex items-start gap-4">
              <AlertCircle size={20} className="text-blue-600 mt-1" />
              <div>
                <p className="text-sm font-bold text-blue-900 uppercase tracking-widest mb-1">Profile Modification Lock</p>
                <p className="text-blue-700/70 text-xs font-medium leading-relaxed">Your profile details are currently locked for editing during the document verification phase. If you notice any discrepancy, please contact the Inspector of Posts (Admin) immediately.</p>
              </div>
            </div>
          </div>
        );
      case 'status':
        return (
          <div className="animate-fade-in bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-8 border-b pb-4">Tracking Application Status</h2>
            <div className="space-y-8 max-w-2xl">
              <StatusStep active title="Registration Completed" date={candidate?.registrationDate} desc="Initial data submission saved in Central Server." />
              <StatusStep active title="Fee Payment" date={candidate?.registrationDate} desc="Application processing fee successfully realized." />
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
                desc="Appointment letter generation and circle allocation." 
              />
            </div>
          </div>
        );
      case 'forms':
        return (
          <div className="animate-fade-in bg-white rounded-3xl shadow-xl border border-gray-100 p-10">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-8 border-b pb-4">My Documents & Forms</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FormCard 
                title="Application Form" 
                desc="Main registration form with your photo and signature."
                available={!!candidate?.applicationFormUrl}
                onView={() => candidate?.applicationFormUrl && setPreviewPdf(candidate.applicationFormUrl)}
                onDownload={() => candidate?.applicationFormUrl && downloadFile(candidate.applicationFormUrl, 'ApplicationForm.pdf')}
              />
              <FormCard 
                title="Attestation Form" 
                desc="Official attestation document signed by authorities."
                available={!!candidate?.attestationFormUrl}
                onView={() => candidate?.attestationFormUrl && setPreviewPdf(candidate.attestationFormUrl)}
                onDownload={() => candidate?.attestationFormUrl && downloadFile(candidate.attestationFormUrl, 'AttestationForm.pdf')}
              />
              <FormCard 
                title="Character Certificate" 
                desc="Verified character certificate from relevant department."
                available={!!candidate?.characterCertUrl}
                onView={() => candidate?.characterCertUrl && setPreviewPdf(candidate.characterCertUrl)}
                onDownload={() => candidate?.characterCertUrl && downloadFile(candidate.characterCertUrl, 'CharacterCertificate.pdf')}
              />
              <FormCard 
                title="Identity Certificate" 
                desc="Proof of identity verified by the Regional Office."
                available={!!candidate?.identityCertUrl}
                onView={() => candidate?.identityCertUrl && setPreviewPdf(candidate.identityCertUrl)}
                onDownload={() => candidate?.identityCertUrl && downloadFile(candidate.identityCertUrl, 'IdentityCertificate.pdf')}
              />
              <FormCard 
                title="Medical Certificate" 
                desc="Fitness certificate submitted during verification."
                available={!!candidate?.medicalCertUrl}
                onView={() => candidate?.medicalCertUrl && setPreviewPdf(candidate.medicalCertUrl)}
                onDownload={() => candidate?.medicalCertUrl && downloadFile(candidate.medicalCertUrl, 'MedicalCertificate.pdf')}
              />
              <FormCard 
                title="Fee Slips" 
                desc="Consolidated fee payment slips for your registration."
                available={!!candidate?.feeSlipsUrl}
                onView={() => candidate?.feeSlipsUrl && setPreviewPdf(candidate.feeSlipsUrl)}
                onDownload={() => candidate?.feeSlipsUrl && downloadFile(candidate.feeSlipsUrl, 'FeeSlips.pdf')}
              />
            </div>

            {candidate?.otherDocuments && candidate.otherDocuments.length > 0 && (
              <div className="mt-12">
                <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight mb-6">Additional Submitted Documents</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {candidate.otherDocuments.map((doc, idx) => (
                    <FormCard 
                      key={`extra-doc-${idx}`}
                      title={doc.name}
                      desc="Extra form submitted during the special drive."
                      available={true}
                      onView={() => setPreviewPdf(doc.url)}
                      onDownload={() => downloadFile(doc.url, doc.name)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      case 'payment':
        return (
          <div className="animate-fade-in bg-white rounded-3xl shadow-xl border border-gray-100 p-10 text-center py-20">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight mb-4">No Pending Dues</h2>
            <p className="text-gray-400 max-w-md mx-auto font-bold uppercase text-xs tracking-widest leading-loose">
              You application fee of ₹100.00 has been successfully paid and reconciled with the Treasury. 
              The transaction serial number is <span className="text-gray-900 font-black">DOPI-9481666-X</span>.
            </p>
            <button className="mt-12 bg-gray-900 text-white px-10 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-black transition-all">
              Download Receipt
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <GovernmentHeader />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Dashboard Sidebar */}
        <aside className="w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-[#D41B2C] text-white p-2 rounded-xl ring-4 ring-[#D41B2C]/10">
                <LayoutDashboard size={20} strokeWidth={2.5} />
              </div>
              <h2 className="font-black text-gray-800 uppercase tracking-tighter text-lg">CANDIDATE PANEL</h2>
            </div>
            
            <nav className="space-y-2">
              <SidebarLink active={activeTab === 'dashboard'} icon={LayoutDashboard} label="Dashboard" onClick={() => setActiveTab('dashboard')} />
              <SidebarLink active={activeTab === 'profile'} icon={User} label="My Profile" onClick={() => setActiveTab('profile')} />
              <SidebarLink active={activeTab === 'status'} icon={CheckCircle} label="Application Status" onClick={() => setActiveTab('status')} />
              <SidebarLink active={activeTab === 'forms'} icon={FileText} label="Uploaded Forms" onClick={() => setActiveTab('forms')} />
              <SidebarLink active={activeTab === 'payment'} icon={CreditCard} label="Fee Payment" onClick={() => setActiveTab('payment')} />
            </nav>
          </div>
          
          <div className="mt-auto p-8 border-t border-gray-50">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 text-red-600 font-bold hover:bg-red-50 w-full p-4 rounded-2xl transition-all"
            >
              <LogOut size={20} strokeWidth={2.5} /> Sign Out
            </button>
          </div>
        </aside>

        {/* Content View */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* PDF Preview Modal */}
      {previewPdf && (
        <div className="fixed inset-0 bg-black/90 z-[100] flex flex-col p-4 md:p-10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white text-xl font-black uppercase tracking-widest">Document Preview</h2>
            <button 
              onClick={() => setPreviewPdf(null)}
              className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all"
            >
              <X size={24} />
            </button>
          </div>
          <div className="flex-1 bg-white rounded-3xl overflow-hidden shadow-2xl relative">
            {previewPdf.startsWith('data:application/pdf') ? (
              <iframe 
                src={previewPdf} 
                className="w-full h-full border-none"
                title="PDF Preview"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gray-50">
                <AlertCircle size={64} className="text-gray-400 mb-6" />
                <p className="text-gray-800 font-bold text-center text-xl uppercase tracking-tight">Preview not supported for this file type</p>
                <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-2 px-10 text-center">Please use the download button to view the document on your device.</p>
                <a 
                  href={previewPdf} 
                  download="Document.pdf"
                  className="mt-10 bg-[#D41B2C] text-white px-12 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-3"
                >
                  <Download size={20} /> Download Now
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function SidebarLink({ icon: Icon, label, active = false, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ${
      active 
        ? 'bg-[#D41B2C] text-white shadow-lg shadow-[#D41B2C]/20' 
        : 'text-gray-400 hover:text-gray-900 hover:bg-gray-50'
    }`}>
      <Icon size={20} strokeWidth={2.5} /> {label}
    </button>
  );
}

function ProfileItem({ label, value }: { label: string, value: any }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{label}</p>
      <p className="text-base font-black text-gray-800">{value || 'N/A'}</p>
    </div>
  );
}

function StatusStep({ active, current, title, desc, date }: { active: boolean, current?: boolean, title: string, desc: string, date?: string }) {
  return (
    <div className="flex gap-6 items-start relative pb-8 last:pb-0">
      <div className="absolute left-[11px] top-6 bottom-0 w-0.5 bg-gray-100" />
      <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 z-10 ${
        active ? 'bg-green-500 shadow-lg shadow-green-200' : 
        current ? 'bg-blue-600 ring-4 ring-blue-100' : 'bg-gray-200'
      }`}>
        {active && <CheckCircle size={14} className="text-white" />}
      </div>
      <div>
        <div className="flex items-center gap-3">
          <h4 className={`font-black uppercase tracking-tight ${active ? 'text-gray-900' : 'text-gray-400'}`}>{title}</h4>
          {date && <span className="text-[9px] font-black bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">{date}</span>}
        </div>
        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">{desc}</p>
      </div>
    </div>
  );
}

const FormCard: React.FC<{ title: string, desc: string, available: boolean, onDownload?: () => void, onView?: () => void }> = ({ title, desc, available, onDownload, onView }) => {
  return (
    <div className={`p-6 rounded-[2rem] border-2 transition-all ${available ? 'border-gray-50 bg-gray-50/30' : 'border-gray-50 opacity-60'}`}>
      <div className="flex justify-between items-start mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${available ? 'bg-[#D41B2C] text-white' : 'bg-gray-200 text-gray-400'}`}>
          <FileText size={24} />
        </div>
        {available ? (
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[9px] font-black uppercase">Available</span>
        ) : (
          <span className="bg-gray-100 text-gray-400 px-3 py-1 rounded-full text-[9px] font-black uppercase">Pending</span>
        )}
      </div>
      <h4 className="text-lg font-black text-gray-900 uppercase tracking-tight leading-tight">{title}</h4>
      <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-2 mb-6 leading-relaxed">{desc}</p>
      
      {available && (
        <div className="flex items-center gap-6">
          <button 
            onClick={onView}
            className="flex items-center gap-2 text-blue-600 font-black text-[10px] uppercase tracking-widest group"
          >
            View Online <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={onDownload}
            className="flex items-center gap-2 text-[#D41B2C] font-black text-[10px] uppercase tracking-widest group"
          >
            Download <Download size={14} className="group-hover:translate-y-1 transition-transform" />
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
      className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all cursor-pointer overflow-hidden relative"
    >
      <div className={`w-16 h-16 rounded-2xl ${color} text-white flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform`}>
         <Icon size={28} />
      </div>
      <h3 className="text-xl font-black text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-gray-400 font-medium leading-relaxed">{desc}</p>
      
      {hasAction && (
        <div className="mt-6 flex items-center gap-2 text-[#D41B2C] font-black text-xs uppercase tracking-widest">
           View Now <ChevronRight size={14} />
        </div>
      )}
      
      {/* Decorative gradient */}
      <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full ${color} opacity-0 group-hover:opacity-10 transition-opacity`} />
    </div>
  );
}
