import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Printer, Download, ArrowLeft, ShieldCheck } from 'lucide-react';
import { api } from '../../lib/api';
import { Candidate } from '../../types';

export default function ApplicationFormView() {
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const email = localStorage.getItem('userEmail');
  const printRef = useRef<HTMLDivElement>(null);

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

  const handlePrint = () => {
    window.print();
  };

  if (loading) return <div className="flex items-center justify-center h-screen font-black uppercase tracking-widest text-[#D41B2C]">Generating Application...</div>;
  if (!candidate) return <div className="p-10 text-center">Candidate data not found.</div>;

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      {/* Control Bar (Hidden on Print) */}
      <div className="bg-white border-b sticky top-0 z-50 print:hidden">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <button 
            onClick={() => navigate('/candidate/dashboard')}
            className="flex items-center gap-2 text-gray-600 font-bold uppercase text-[10px] tracking-widest hover:text-black transition-colors"
          >
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <div className="flex gap-4">
            <button 
              onClick={handlePrint}
              className="bg-[#D41B2C] text-white px-6 py-2.5 rounded-xl flex items-center gap-2 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-[#D41B2C]/20 hover:bg-black transition-all"
            >
              <Printer size={16} /> Print Application
            </button>
          </div>
        </div>
      </div>

      {/* Printable Area */}
      <div className="max-w-[800px] mx-auto bg-white p-12 mt-10 shadow-xl print:shadow-none print:mt-0 print:p-8 rounded-3xl print:rounded-none" ref={printRef}>
        {/* Header Block */}
        <div className="border-b-4 border-[#D41B2C] pb-8 mb-8 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="bg-[#D41B2C] p-2.5 rounded-2xl">
                 <Landmark size={32} className="text-white" />
              </div>
              <div>
                 <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">DEPARTMENT OF POSTS</h1>
                 <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Government of India · Jabalpur Regional Office</p>
                 <p className="text-[11px] font-black text-[#D41B2C] uppercase tracking-tighter mt-1">GDS ONLINE ENGAGEMENT SPECIAL DRIVE 2025-26</p>
              </div>
           </div>
           <div className="text-right">
              <div className="inline-block border-2 border-gray-100 p-2 rounded-xl mb-1 bg-gray-50">
                <p className="text-[8px] font-black uppercase tracking-widest text-gray-400">Registration No.</p>
                <p className="text-sm font-black text-gray-900 leading-none">{candidate.registrationNumber}</p>
              </div>
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none">Dated: {candidate.registrationDate}</p>
           </div>
        </div>

        {/* Candidate Summary Box */}
        <div className="grid grid-cols-4 gap-8 mb-10">
           <div className="col-span-3 space-y-8">
              <div>
                <h2 className="text-[10px] font-black text-[#D41B2C] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <ShieldCheck size={14} /> 01. Personal Information
                </h2>
                <div className="grid grid-cols-2 gap-y-6 gap-x-12">
                   <InfoField label="Candidate Name" value={candidate.name} />
                   <InfoField label="Gender" value={candidate.gender} />
                   <InfoField label="Father's Name" value={candidate.fatherName} />
                   <InfoField label="Date of Birth" value={candidate.dob} />
                   <InfoField label="Mother's Name" value={candidate.motherName} />
                   <InfoField label="Community" value={candidate.community} />
                </div>
              </div>
           </div>
           <div className="space-y-4">
              <div className="w-full aspect-[3/4] border-2 border-gray-100 rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center relative">
                 {candidate.photo ? (
                   <img src={candidate.photo} alt="Photo" className="w-full h-full object-cover" />
                 ) : (
                   <div className="text-[8px] font-black text-gray-300 uppercase text-center p-4 italic">PHOTO NOT UPLOADED</div>
                 )}
                 <div className="absolute top-2 right-2 flex gap-1">
                   {candidate.photo && <ShieldCheck size={12} className="text-green-500 bg-white rounded-full" />}
                 </div>
              </div>
              <div className="w-full aspect-[3/1] border-2 border-gray-100 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center relative">
                 {candidate.signature ? (
                   <img src={candidate.signature} alt="Signature" className="w-full h-full object-contain p-2" />
                 ) : (
                   <div className="text-[8px] font-black text-gray-300 uppercase italic">SIGNATURE NOT UPLOADED</div>
                 )}
              </div>
           </div>
        </div>

        {/* Address & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10 border-t border-b border-gray-100 py-8">
           <div className="space-y-4">
              <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">02. Communication Details</h2>
              <InfoField label="Mobile Number" value={candidate.mobile} />
              <InfoField label="Email Address" value={candidate.email} />
              <InfoField label="Aadhaar Number" value="********4812" />
           </div>
           <div className="space-y-4">
              <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4">03. Address Detail</h2>
              <div className="space-y-1">
                 <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Permanent Address</p>
                 <p className="text-[11px] font-black text-gray-900 leading-relaxed uppercase">
                    {candidate.permanentAddress.doorNo}, {candidate.permanentAddress.street}, {candidate.permanentAddress.village},<br/>
                    {candidate.permanentAddress.district}, {candidate.permanentAddress.state} - {candidate.permanentAddress.pincode}
                 </p>
              </div>
           </div>
        </div>

        {/* Marks Details */}
        <div className="mb-10">
           <h2 className="text-[10px] font-black text-[#D41B2C] uppercase tracking-[0.2em] mb-6">04. Qualification & Marks (Secondary School Examination)</h2>
           <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 mb-6">
              <div className="grid grid-cols-4 px-6 py-3 bg-gray-100 border-b border-gray-200">
                 <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Board</p>
                 <p className="text-[11px] font-black text-gray-900 col-span-3">{candidate.board}</p>
              </div>
              <div className="grid grid-cols-3 gap-y-4 p-6">
                 {candidate.subjects.map((sub, idx) => (
                    <div key={idx} className="flex flex-col">
                       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">{sub.name}</p>
                       <p className="text-[13px] font-black text-gray-900">
                         {candidate.resultType === 'Percentage' ? sub.marks : sub.grade || sub.points}
                       </p>
                    </div>
                 ))}
              </div>
           </div>
           <div className="flex items-center gap-10">
              <InfoField label="Result Type" value={candidate.resultType} />
              <InfoField label="Year of Passing" value={candidate.yearOfPassing} />
              <InfoField label="Tenth Passing State" value={candidate.tenthPassedState} />
           </div>
        </div>

        {/* Preferences */}
        <div className="mb-12">
           <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6">05. Post Preferences Submitted</h2>
           <div className="overflow-hidden border border-gray-100 rounded-2xl">
              <table className="w-full">
                 <thead className="bg-gray-50">
                    <tr className="border-b border-gray-100">
                       <th className="px-4 py-3 text-left text-[8px] font-black text-gray-400 uppercase tracking-widest">S.No</th>
                       <th className="px-4 py-3 text-left text-[8px] font-black text-gray-400 uppercase tracking-widest">Division</th>
                       <th className="px-4 py-3 text-left text-[8px] font-black text-gray-400 uppercase tracking-widest">Post Name</th>
                       <th className="px-4 py-3 text-left text-[8px] font-black text-gray-400 uppercase tracking-widest">Category</th>
                    </tr>
                 </thead>
                 <tbody>
                    {candidate.appliedPosts.map((post, idx) => (
                       <tr key={idx} className="border-b border-gray-50 last:border-0">
                          <td className="px-4 py-3 text-[10px] font-bold text-gray-400">{idx + 1}</td>
                          <td className="px-4 py-3 text-[10px] font-black text-gray-900 uppercase">{post.division}</td>
                          <td className="px-4 py-3 text-[10px] font-black text-gray-900 uppercase">{post.post} ({post.office})</td>
                          <td className="px-4 py-3 text-[10px] font-bold text-blue-600 uppercase">{post.category}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* Disclaimer */}
        <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 mb-12">
           <h3 className="text-[10px] font-black text-gray-900 uppercase tracking-widest mb-3 italic underline">Declaration by Candidate</h3>
           <p className="text-[10px] font-medium text-gray-500 leading-relaxed text-justify">
              I hereby declare that all the information furnished by me in this application are true, complete and correct. I understand that in the event of any information being found false or incorrect at any stage, my candidacy/appointment is liable to be cancelled/terminated. I have read all the instructions and rules related to the GDS Recruitment Special Drive 2025 and I am eligible for the posts applied.
           </p>
           <div className="mt-12 flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black text-gray-900 mb-1">Digitally Signed at:</p>
                <p className="text-[9px] font-bold text-gray-400">{candidate.registrationDate}</p>
              </div>
              <div className="text-center w-32 border-t border-gray-300 pt-2">
                 <p className="text-[9px] font-black uppercase text-gray-900">Full Signature</p>
              </div>
           </div>
        </div>

        {/* Verification Footnote */}
        <div className="flex justify-between items-center text-[8px] text-gray-400 font-bold uppercase tracking-widest border-t border-gray-100 pt-4">
           <span>IP Track: 157.34.201.55</span>
           <span>System ID: DOP-JAB-2026-X8</span>
           <span>Generated on: {new Date().toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

function InfoField({ label, value }: { label: string, value: any }) {
  return (
    <div className="space-y-1">
       <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
       <p className="text-[12px] font-black text-gray-900 uppercase">{value || '---'}</p>
    </div>
  );
}
