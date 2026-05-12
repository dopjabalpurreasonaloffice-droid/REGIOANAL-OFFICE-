import React from 'react';
import { Candidate } from '../types';

export const RegistrationPDF = ({ candidate }: { candidate: Candidate }) => {
  return (
    <div id="registration-pdf" className="bg-white p-10 font-serif text-[12px] leading-relaxed max-w-[800px] border border-black mx-auto print:border-none">
       {/* PDF Header */}
       <div className="text-center border-b-2 border-black pb-4 mb-6">
          <h1 className="text-xl font-bold uppercase">Department of Post</h1>
          <h2 className="text-lg font-bold uppercase">Gramin Dak Sevak Online Engagement - Special Drive</h2>
          <h3 className="text-md font-bold uppercase tracking-widest mt-1">Registration Slip</h3>
       </div>

       {/* Personal Details Table */}
       <table className="w-full border-collapse border border-black mb-6">
          <thead>
             <tr className="bg-gray-100 uppercase font-bold border border-black">
                <th colSpan={4} className="p-2 text-left">Personal Details</th>
             </tr>
          </thead>
          <tbody>
             <tr>
                <td className="p-2 border border-black font-bold w-1/4">Registration No:</td>
                <td className="p-2 border border-black w-1/4 uppercase">{candidate.registrationNumber}</td>
                <td className="p-2 border border-black font-bold w-1/4">Candidate Name:</td>
                <td className="p-2 border border-black w-1/4 ">{candidate.name}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Father's Name:</td>
                <td className="p-2 border border-black">{candidate.fatherName}</td>
                <td className="p-2 border border-black font-bold">Mother's Name:</td>
                <td className="p-2 border border-black">{candidate.motherName}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Mobile Number:</td>
                <td className="p-2 border border-black">{candidate.mobile}</td>
                <td className="p-2 border border-black font-bold">Email ID:</td>
                <td className="p-2 border border-black">{candidate.email}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Date of Birth:</td>
                <td className="p-2 border border-black">{candidate.dob}</td>
                <td className="p-2 border border-black font-bold">Gender:</td>
                <td className="p-2 border border-black">{candidate.gender}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Community:</td>
                <td className="p-2 border border-black">{candidate.community}</td>
                <td className="p-2 border border-black font-bold">PWD Status:</td>
                <td className="p-2 border border-black">{candidate.pwdStatus}</td>
             </tr>
          </tbody>
       </table>

       {/* Address Table */}
       <div className="grid grid-cols-2 gap-0">
          <AddressTable title="Present Address" address={candidate.presentAddress} />
          <AddressTable title="Permanent Address" address={candidate.permanentAddress} />
       </div>

       {/* Education Table */}
       <table className="w-full border-collapse border border-black mt-6 mb-6">
          <thead>
             <tr className="bg-gray-100 uppercase font-bold border border-black text-center">
                <th colSpan={2} className="p-2">Academic Qualifications</th>
             </tr>
          </thead>
          <tbody>
             <tr>
                <td className="p-2 border border-black font-bold w-1/2">Passing State:</td>
                <td className="p-2 border border-black">{candidate.tenthPassedState}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Year of Passing:</td>
                <td className="p-2 border border-black">{candidate.yearOfPassing}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Board:</td>
                <td className="p-2 border border-black">{candidate.board}</td>
             </tr>
             <tr>
                <td className="p-2 border border-black font-bold">Result Type:</td>
                <td className="p-2 border border-black">{candidate.resultType}</td>
             </tr>
          </tbody>
       </table>

       {/* Subject Table */}
       <table className="w-full border-collapse border border-black mb-10 text-center">
          <thead className="bg-gray-50 border border-black uppercase font-bold">
             <tr>
                <th className="p-2 border border-black">Subject Name</th>
                <th className="p-2 border border-black">Marks Obtained</th>
             </tr>
          </thead>
          <tbody>
             {candidate.subjects.map((sub, i) => (
                <tr key={i}>
                   <td className="p-2 border border-black">{sub.name}</td>
                   <td className="p-2 border border-black">{sub.marks}</td>
                </tr>
             ))}
          </tbody>
       </table>

       {/* Declaration */}
       <div className="text-[10px] space-y-2 mt-20">
          <p className="font-bold">DECLARATION:</p>
          <ol className="list-decimal pl-4 space-y-1">
             <li>I hereby declare that all statements made in this application are true and correct to the best of my knowledge.</li>
             <li>I understand that if any information is found false, my candidature will be cancelled immediately.</li>
             <li>I have read all instructions and abide by the rules of Department of Posts.</li>
          </ol>
       </div>

       {/* Signatures */}
       <div className="flex justify-between items-end mt-20 px-4">
          <div className="text-center">
             <div className="w-32 h-10 border-b border-black mb-2"></div>
             <p className="text-[10px] font-bold">Candidate Signature</p>
          </div>
          <div className="text-center">
             <p className="font-mono text-[10px] mb-2">{new Date().toLocaleString()}</p>
             <div className="w-32 h-12 bg-gray-50 border border-gray-200 flex items-center justify-center italic text-gray-400 text-[8px]">OFFICIAL STAMP</div>
             <p className="text-[10px] font-bold mt-2">Issuing Authority</p>
          </div>
       </div>
    </div>
  );
};

function AddressTable({ title, address }: { title: string, address: any }) {
  return (
    <table className="w-full border-collapse border border-black">
       <thead>
          <tr className="bg-gray-50 uppercase font-bold border border-black">
             <th className="p-2 text-center text-[10px]">{title}</th>
          </tr>
       </thead>
       <tbody className="text-[10px]">
          <tr><td className="p-1 border border-black">Door/St: {address.doorNo}, {address.street}</td></tr>
          <tr><td className="p-1 border border-black">Village: {address.village}</td></tr>
          <tr><td className="p-1 border border-black">Panchayat: {address.panchayat}</td></tr>
          <tr><td className="p-1 border border-black">Dist: {address.district}</td></tr>
          <tr><td className="p-1 border border-black">Pincode: {address.pincode}</td></tr>
       </tbody>
    </table>
  );
}
