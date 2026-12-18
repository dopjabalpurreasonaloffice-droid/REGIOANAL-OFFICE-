import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { GovernmentHeader } from '../components/GovernmentHeader';
import { User, Lock, Mail, ChevronRight, AlertCircle, Eye, EyeOff, ShieldCheck, ArrowLeft, Loader2, Globe } from 'lucide-react';
import { api } from '../lib/api';
import { auth } from '../lib/firebase';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';

export default function LoginPage() {
  const { type: rawType } = useParams<{ type: string }>();
  const type = (rawType as 'candidate' | 'admin' | 'site-admin') || 'candidate';
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      
      const adminEmails = [
        'dopregionalofficejabalpur@gmail.com',
        'dopjabalpurreasonaloffice@gmail.com',
        'jbpinsp481666@post.gov.in',
        'sandeepahirwarkat@gmail.com'
      ];

      if (adminEmails.includes(result.user.email?.toLowerCase() || '')) {
        localStorage.setItem('userTier', type === 'site-admin' ? 'site-admin' : 'admin');
        localStorage.setItem('userEmail', result.user.email!);
        navigate(type === 'site-admin' ? '/site-admin/dashboard' : '/admin/dashboard');
      } else {
        await auth.signOut();
        throw new Error('This Google account is not authorized as an administrator.');
      }
    } catch (err: any) {
      setError(err.message || 'Google authentication failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (type === 'candidate') {
        const cleanedEmail = userId.trim().toLowerCase();
        const registeredCandidate = await api.getCandidateByEmail(cleanedEmail);

        if (!registeredCandidate) {
          throw new Error('This email is not registered. Please contact the administrator.');
        }

        // Candidate exists in Firestore. Now try to authenticate using Firebase Auth.
        try {
          console.log(`Attempting Firebase Auth sign-in for candidate: ${cleanedEmail}`);
          await signInWithEmailAndPassword(auth, cleanedEmail, password);
          console.log(`Firebase Auth login successful for candidate: ${cleanedEmail}`);
        } catch (authErr: any) {
          console.warn(`Firebase Auth sign-in failed for candidate: ${cleanedEmail}. Code: ${authErr.code}, Message: ${authErr.message}`);
          
          if (
            authErr.code === 'auth/user-not-found' || 
            authErr.code === 'auth/invalid-credential' || 
            authErr.code === 'auth/wrong-password'
          ) {
            try {
              console.log(`Candidate exists in Firestore but Firebase Auth account is missing or credentials did not match. Attempting auto-registration in Firebase Auth...`);
              await createUserWithEmailAndPassword(auth, cleanedEmail, password);
              console.log(`Successfully auto-registered and logged in candidate in Firebase Auth: ${cleanedEmail}`);
            } catch (createErr: any) {
              console.error(`Firebase Auth auto-registration failed for candidate: ${cleanedEmail}. Code: ${createErr.code}, Message: ${createErr.message}`);
              if (createErr.code === 'auth/email-already-in-use') {
                throw new Error('Invalid Password. Please use correct credentials or contact your administrator.');
              } else {
                throw new Error(`Authentication system encountered an issue: ${createErr.message}`);
              }
            }
          } else {
            throw new Error(`Authentication error: ${authErr.message}`);
          }
        }

        localStorage.setItem('userTier', 'candidate');
        localStorage.setItem('userEmail', registeredCandidate.email!);
        localStorage.setItem('userName', registeredCandidate.name);
        navigate('/candidate/dashboard');
      } else if (type === 'admin') {
        if (userId === 'jbpinsp481666' && password === 'jbpadmin$07@12') {
          const adminEmail = 'jbpinsp481666@post.gov.in';
          try {
            console.log(`Manual admin login: syncing with Firebase Auth for ${adminEmail}`);
            await signInWithEmailAndPassword(auth, adminEmail, password);
          } catch (authErr: any) {
            if (authErr.code === 'auth/user-not-found' || authErr.code === 'auth/invalid-credential' || authErr.code === 'auth/wrong-password') {
              try {
                console.log(`Admin account doesn't exist on Firebase Auth, auto-creating...`);
                await createUserWithEmailAndPassword(auth, adminEmail, password);
              } catch (createErr) {
                console.warn('Failed to auto-create admin account in Firebase Auth', createErr);
              }
            } else {
              console.warn('Firebase Auth sign-in failed for admin', authErr);
            }
          }
          localStorage.setItem('userTier', 'admin');
          localStorage.setItem('userEmail', adminEmail);
          navigate('/admin/dashboard');
        } else {
          throw new Error('Invalid Inspector Credentials. Consider using Google Sign-In for full access.');
        }
      } else if (type === 'site-admin') {
        if (userId === 'siteadmin11' && password === 'jbpregion$07@12') {
          const siteAdminEmail = 'dopjabalpurreasonaloffice@gmail.com';
          try {
            console.log(`Manual site-admin login: syncing with Firebase Auth for ${siteAdminEmail}`);
            await signInWithEmailAndPassword(auth, siteAdminEmail, password);
          } catch (authErr: any) {
            if (authErr.code === 'auth/user-not-found' || authErr.code === 'auth/invalid-credential' || authErr.code === 'auth/wrong-password') {
              try {
                console.log(`Site Admin account doesn't exist on Firebase Auth, auto-creating...`);
                await createUserWithEmailAndPassword(auth, siteAdminEmail, password);
              } catch (createErr) {
                console.warn('Failed to auto-create site admin account in Firebase Auth', createErr);
              }
            } else {
              console.warn('Firebase Auth sign-in failed for site admin', authErr);
            }
          }
          localStorage.setItem('userTier', 'site-admin');
          localStorage.setItem('userEmail', siteAdminEmail);
          navigate('/site-admin/dashboard');
        } else {
          throw new Error('Invalid Site Admin Credentials.');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const getThemeColor = () => {
    if (type === 'admin') return '#b91c1c';
    if (type === 'site-admin') return '#0f172a';
    return '#D41B2C';
  };

  const getTitle = () => {
    if (type === 'candidate') return 'Candidate Portal';
    if (type === 'admin') return 'Admin Dashboard';
    if (type === 'site-admin') return 'Site Administration';
    return 'Secure Access';
  };

  const themeColor = getThemeColor();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans selection:bg-red-100 selection:text-red-900">
      <GovernmentHeader />
      
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-[500px]"
        >
          {/* Card Container */}
          <div className="bg-white rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden relative">
            
            {/* Top Branding Section */}
            <div 
              className="p-10 text-center relative overflow-hidden"
              style={{ backgroundColor: themeColor }}
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12 blur-xl" />
              
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl mx-auto flex items-center justify-center border border-white/20 mb-6"
              >
                {type === 'candidate' ? (
                  <User size={40} className="text-white" strokeWidth={1.5} />
                ) : type === 'admin' ? (
                  <ShieldCheck size={40} className="text-white" strokeWidth={1.5} />
                ) : (
                  <Globe size={40} className="text-white" strokeWidth={1.5} />
                )}
              </motion.div>
              
              <h2 className="text-3xl font-black text-white uppercase tracking-tight leading-none mb-2">
                {getTitle()}
              </h2>
              <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.3em]">
                GDS Recruitment Management System
              </p>
            </div>

            {/* Form Section */}
            <div className="p-10 pt-12 space-y-8">
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold border border-red-100 mb-2 overflow-hidden"
                  >
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-6">
                  {/* User ID Field */}
                  <div className="space-y-2 group">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-2 tracking-widest transition-colors group-focus-within:text-gray-900">
                      {type === 'candidate' ? 'Registered Email Address' : 'Officer User ID'}
                    </label>
                    <div className="relative">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-gray-900 transition-colors">
                        {type === 'candidate' ? <Mail size={20} strokeWidth={2.5} /> : <User size={20} strokeWidth={2.5} />}
                      </div>
                      <input 
                        type="text" 
                        required
                        value={userId}
                        onChange={(e) => setUserId(e.target.value)}
                        disabled={isLoading}
                        placeholder={type === 'candidate' ? 'name@example.com' : 'Enter User ID'}
                        className="w-full bg-gray-50 border-2 border-transparent focus:border-gray-900 focus:bg-white rounded-2xl py-5 pl-14 pr-5 outline-none transition-all font-bold text-gray-800 placeholder:text-gray-300 disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* Password Field */}
                  <div className="space-y-2 group">
                    <div className="flex justify-between items-center px-2">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest transition-colors group-focus-within:text-gray-900">
                        Password
                      </label>
                      <button type="button" className="text-[9px] font-black text-blue-600 uppercase tracking-widest hover:underline">
                        Forgot?
                      </button>
                    </div>
                    <div className="relative">
                      <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-gray-900 transition-colors">
                        <Lock size={20} strokeWidth={2.5} />
                      </div>
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={isLoading}
                        placeholder="••••••••"
                        className="w-full bg-gray-50 border-2 border-transparent focus:border-gray-900 focus:bg-white rounded-2xl py-5 pl-14 pr-14 outline-none transition-all font-bold text-gray-800 placeholder:text-gray-300 tracking-widest disabled:opacity-50"
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-600 transition-colors"
                      >
                        {showPassword ? <EyeOff size={20} strokeWidth={2.5} /> : <Eye size={20} strokeWidth={2.5} />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Login Button */}
                <motion.button 
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  style={{ backgroundColor: themeColor }}
                  className="w-full text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {isLoading ? (
                    <Loader2 size={24} className="animate-spin" />
                  ) : (
                    <>
                      Sign In Now
                      <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
                    </>
                  )}
                </motion.button>
              </form>

              {/* Footer Links */}
              <div className="pt-6 border-t border-gray-50 text-center space-y-6">
                {type === 'candidate' && (
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">New to the portal?</p>
                    <button 
                      type="button"
                      onClick={() => alert("Candidate self-registration is currently closed as per RO Jabalpur instructions. Please contact your nearest Head Post Office for manual registration updates.")}
                      className="w-full bg-blue-50 text-blue-600 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-blue-100 transition-colors border border-blue-100/50"
                    >
                      Register Now
                    </button>
                  </div>
                )}
                
                <div className="flex items-center justify-center gap-6">
                  <button 
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest"
                  >
                    <ArrowLeft size={14} strokeWidth={3} /> Return to Home
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom Security Info */}
          <div className="mt-10 px-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <ShieldCheck size={16} className="text-green-500" />
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest italic">Encrypted Secure Portal</span>
            </div>
            <p className="text-[10px] text-gray-400 font-bold leading-relaxed opacity-60">
              This system is protected by Government of India cybersecurity protocols. 
              Unauthorized access attempts will be investigated and reported.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
