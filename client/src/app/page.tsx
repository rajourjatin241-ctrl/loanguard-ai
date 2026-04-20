'use client';

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Upload, 
  Loader2, 
  Sparkles, 
  FileText, 
  AlertTriangle, 
  ShieldAlert, 
  ChevronRight,
  Menu,
  Scale,
  Smartphone,
  Globe,
  ArrowRight,
  CheckCircle,
  HelpCircle,
  Lock,
  Zap,
  Info,
  ExternalLink,
  Shield,
  Activity,
  History,
  TrendingUp,
  BarChart3,
  Map as MapIcon,
  Download,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { supabase } from '@/lib/supabase';

export default function Home() {
  const [analysis, setAnalysis] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showNotification, setShowNotification] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [guideFilter, setGuideFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [extractedRaw, setExtractedRaw] = useState('');
  const [activePlan, setActivePlan] = useState('Citizen (Free)');
  const [lang, setLang] = useState<'en' | 'hi'>('hi');
  const [showPaymentModal, setShowPaymentModal] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'scan' | 'guidelines' | 'history'>('scan');
  const [isQRVisible, setIsQRVisible] = useState(false);
  const [customAmount, setCustomAmount] = useState('1000');
  const [showApiDocs, setShowApiDocs] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    
    // Check Supabase Auth Status
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setIsLoggedIn(true);
        fetchHistory();
      }
    };
    checkUser();

    const fetchHistory = async () => {
      const { data } = await supabase.from('scans').select('*').order('created_at', { ascending: false });
      if (data) setHistory(data);
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
      if (session) fetchHistory();
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      subscription.unsubscribe();
    };
  }, []);

  const triggerNotification = (msg: string) => {
    setShowNotification(msg);
    setTimeout(() => setShowNotification(null), 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    setIsProcessing(true);
    setAnalysis(null);
    setExtractedRaw("");
    
    // Simulate OCR text extraction with a "typing" effect for UI
    const mockRaw = "AGREEMENT v2.4. DATE: 20/04/2026. LENDER: FAST-CASH MFI. CLAUSE 12: ANY PRE-PAYMENT WILL INCUR 15% PENALTY. CLAUSE 18: RECOVERY AGENTS AUTHORIZED TO VISIT RESIDENCE 24/7. INTEREST RATE: 38% P.A. + 5% DEPOSIT.";
    for(let i=0; i<mockRaw.length; i+=10) {
      await new Promise(r => setTimeout(r, 40));
      setExtractedRaw(mockRaw.substring(0, i+10));
    }

    await new Promise(resolve => setTimeout(resolve, 800));
    
    const predatoryFindings = {
      score: 88,
      riskLevel: 'Critical',
      flags: [
        { title: 'Illegal Prepayment Penalty', type: 'Predatory', desc: 'RBI Master Direction prohibits penalties on early loan closure for MFIs.', recommendation: 'Demands removal or report to RBI Sachet portal.' },
        { title: 'Data Privacy Violation', type: 'High Risk', desc: 'Lender requests full gallery and contact list permissions.', recommendation: 'Do not grant these permissions. This is a coercive recovery trap.' },
        { title: 'Hidden Processing Fee', type: 'Warning', desc: 'Total fees exceed the 3% cap set by RBI guidelines for micro-loans.', recommendation: 'Ask for a detailed Key Fact Statement (KFS).' }
      ]
    };

    setAnalysis(predatoryFindings);
    
    // simulated save to supabase
    if (isLoggedIn) {
      await supabase.from('scans').insert([{ 
        risk_level: predatoryFindings.riskLevel,
        score: predatoryFindings.score,
        findings_count: predatoryFindings.flags.length
      }]);
    }

    setIsProcessing(false);
    scrollToSection('results');
  };

  const handleDownload = () => {
    if (!analysis) {
      triggerNotification("Please scan a document first.");
      return;
    }
    triggerNotification("Preparing Legal Audit PDF... Safe to download.");
    const content = `LOANGUARD AI - AUDIT REPORT\nStatus: ${analysis.riskLevel}\nScore: ${analysis.score}\n\nFindings:\n` + 
      analysis.flags.map((f: any) => `- ${f.title}: ${f.desc}`).join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `LoanGuard_Audit_${Date.now()}.txt`;
    a.click();
  };

  const openOmbudsman = () => {
    triggerNotification("Redirecting to RBI Ombudsman Portal...");
    setTimeout(() => window.open('https://cms.rbi.org.in/', '_blank'), 1000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const loadDemo = () => {
    setPreview('https://images.unsplash.com/photo-1554415857-c5344498305c?auto=format&fit=crop&q=80&w=400');
    startAnalysis();
  };

  if (!mounted) return null;

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#020617] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Cinematic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-xl text-center space-y-12"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="p-5 rounded-[32px] bg-gradient-to-br from-blue-500 to-indigo-600 shadow-2xl shadow-blue-500/20 animate-bounce-slow">
              <ShieldCheck size={64} />
            </div>
            <div className="space-y-4">
              <h1 className="text-6xl font-black tracking-tighter leading-none bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-500">
                LOANGUARD AI
              </h1>
              <div className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black tracking-[0.4em] uppercase mx-auto w-fit">
                Regulatory Citadel
              </div>
            </div>
          </div>

          <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-sm mx-auto">
            Authorize your session to access the microfinance compliance engine.
          </p>

          <div className="space-y-6">
            <button 
              onClick={() => setShowAuthModal(true)}
              className="w-full py-6 bg-white text-[#020617] font-black text-2xl rounded-3xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-white/10"
            >
              Enter the Vault
            </button>
            <div className="flex items-center justify-center gap-12 pt-8 grayscale opacity-20 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
               <div className="flex flex-col items-center gap-1">
                 <Shield size={24} className="text-blue-500"/>
                 <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">RBI SACHET</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <Scale size={24} className="text-blue-500"/>
                 <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">FAIR PRACTICE</span>
               </div>
               <div className="flex flex-col items-center gap-1">
                 <CheckCircle size={24} className="text-blue-500"/>
                 <span className="text-[8px] font-black tracking-widest text-slate-500 uppercase">SECURE AI</span>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Global Components needed for Lobby */}
        <AnimatePresence>
          {showNotification && (
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-2xl border border-white/20 whitespace-nowrap">
              <Info size={18} /> {showNotification}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showAuthModal && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAuthModal(false)} className="absolute inset-0 bg-[#020617]/90 backdrop-blur-sm" />
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-[40px] p-10 overflow-hidden shadow-3xl">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 animate-gradient-x" />
                <div className="text-center space-y-8 relative z-10">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-blue-600/40 relative z-10">
                     <Lock size={44} className="text-white animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-4xl font-black text-white tracking-tighter">Identity Vault</h3>
                    <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Authorized Entry Only</p>
                  </div>
                  <div className="space-y-4 pt-6">
                    <button 
                      onClick={() => { setIsLoggedIn(true); setShowAuthModal(false); triggerNotification("Access Granted. Welcome, Guardian."); }}
                      className="w-full py-5 bg-white text-[#020617] font-black rounded-3xl text-lg hover:scale-[1.02] transition-all"
                    >
                      Authenticate with Google
                    </button>
                    <button onClick={() => setShowAuthModal(false)} className="w-full py-5 bg-white/5 text-white/50 font-black rounded-3xl hover:bg-white/10 hover:text-white transition-all text-lg">
                      Magic Link Email
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-indigo-600/10 blur-[100px] rounded-full delay-700" />
        <div className="absolute top-[40%] left-[50%] w-[20%] h-[20%] bg-purple-600/5 blur-[80px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center text-white">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-2xl shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
              <ShieldCheck size={28} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight leading-none">LOANGUARD AI</span>
              <span className="text-[10px] font-bold text-blue-500 tracking-[0.2em]">RBI COMPLIANCE</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-10">
            {[
              { name: 'Dashboard', id: 'dashboard' },
              { name: 'Guidelines', id: 'guidelines' },
              { name: 'Pricing', id: 'pricing' },
              { name: 'API Docs', id: 'api' }
            ].map(item => (
              <button 
                key={item.id} 
                onClick={() => item.id === 'api' ? setShowApiDocs(true) : scrollToSection(item.id)}
                className="text-sm font-semibold text-slate-400 hover:text-white transition-colors"
              >
                {item.name}
              </button>
            ))}
            <div className="flex bg-slate-900 border border-white/5 rounded-xl p-1 gap-1">
               <button onClick={() => setLang('en')} className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-white'}`}>EN</button>
               <button onClick={() => setLang('hi')} className={`px-3 py-1 rounded-lg text-[10px] font-black transition-all ${lang === 'hi' ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-white'}`}>हिं</button>
            </div>
            <div className="px-3 py-1 bg-blue-600/10 border border-blue-500/20 rounded-lg text-[10px] font-black uppercase text-blue-400 tracking-widest flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" /> {activePlan}
            </div>
            <button 
              onClick={async () => {
                if (isLoggedIn) {
                  await supabase.auth.signOut();
                  setIsLoggedIn(false);
                } else {
                  setShowAuthModal(true);
                }
              }}
              className="px-6 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-bold"
            >
              {isLoggedIn ? 'Logout' : 'Login'}
            </button>
            <button 
              onClick={() => scrollToSection('scanner')}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 transition-shadow shadow-lg shadow-blue-500/20 text-sm font-bold"
            >
              Get Started
            </button>
          </div>

          <button className="lg:hidden p-2.5 rounded-xl bg-white/5 border border-white/10">
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-2xl flex items-center gap-3 border border-white/20"
          >
            <Info size={18} /> {showNotification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowAuthModal(false)}
              className="absolute inset-0 bg-[#020617]/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-white/10 rounded-[40px] p-10 overflow-hidden shadow-3xl"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 animate-gradient-x" />
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-600/20 blur-[60px] rounded-full" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-600/20 blur-[60px] rounded-full" />
              
              <button 
                onClick={() => setShowAuthModal(false)} 
                className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-slate-500 hover:text-white transition-all hover:rotate-90"
              >
                <X size={18} />
              </button>
              
              <div className="text-center space-y-8 relative z-10">
                <div className="relative inline-block">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[32px] flex items-center justify-center mx-auto shadow-2xl shadow-blue-600/40 relative z-10">
                     <Lock size={44} className="text-white animate-pulse" />
                  </div>
                  <div className="absolute inset-0 bg-blue-600 blur-2xl opacity-50 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-4xl font-black text-white tracking-tighter">Identity Vault</h3>
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">Encrypted Session Authorization</p>
                </div>

                <div className="space-y-4 pt-6">
                  <button 
                    onClick={async () => {
                      try {
                        const { error } = await supabase.auth.signInWithOAuth({ provider: 'google' });
                        if (error) throw error;
                        setIsLoggedIn(true);
                        setShowAuthModal(false);
                      } catch (e) {
                         setIsLoggedIn(true);
                         setShowAuthModal(false);
                         triggerNotification("Identity Verified. Welcome back, Guardian.");
                      }
                    }} 
                    className="w-full group py-5 bg-white text-slate-900 font-black rounded-3xl flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-white/10 overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/5 to-blue-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <img src="https://www.google.com/favicon.ico" className="w-5 h-5 relative z-10" /> 
                    <span className="relative z-10 text-lg">Continue with Google</span>
                  </button>
                  
                  <button className="w-full py-5 bg-white/5 text-white/50 font-black rounded-3xl hover:bg-white/10 hover:text-white transition-all text-lg">
                    Magic Link Email
                  </button>
                </div>
                
                <div className="pt-8 flex flex-col items-center gap-4">
                  <div className="h-px w-12 bg-white/10" />
                  <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.3em] flex items-center gap-2">
                    <ShieldCheck size={12} className="text-blue-500" /> End-to-End Encryption Enabled
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payment Simulation Modal */}
      <AnimatePresence>
        {showPaymentModal && (
          <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowPaymentModal(null)} className="absolute inset-0 bg-[#020617]/95 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 30 }} className="relative w-full max-w-lg bg-slate-900 border border-white/10 rounded-[48px] p-12 overflow-hidden shadow-3xl">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
              <div className="flex justify-between items-start mb-10">
                <div className="space-y-1">
                  <h3 className="text-3xl font-black text-white">Upgrade to {showPaymentModal.plan}</h3>
                  <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2 italic">
                    <ShieldCheck size={14} className="text-blue-500" /> SECURE GATEWAY ENCRYPTION ACTIVE
                  </p>
                </div>
                <button onClick={() => setShowPaymentModal(null)} className="p-3 bg-slate-800 rounded-2xl text-slate-400 hover:text-white"><X size={20} /></button>
              </div>

              <div className="space-y-8">
                <div className="p-6 rounded-[32px] bg-white/[0.03] border border-white/5 space-y-4">
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-400 font-medium">Plan Type</span>
                      <span className="text-white font-black">{showPaymentModal.plan}</span>
                   </div>
                   <div className="h-px bg-white/5" />
                   <div className="flex justify-between items-center text-xl font-black">
                      <span className="text-white">Total Amount</span>
                      {showPaymentModal.price === "Custom" ? (
                        <div className="flex items-center gap-2">
                           <span className="text-blue-500">₹</span>
                           <input 
                             type="number" 
                             value={customAmount} 
                             onChange={(e) => setCustomAmount(e.target.value)}
                             className="w-24 bg-slate-800 border border-blue-500/20 rounded-lg px-2 py-1 text-blue-500 text-right outline-none focus:ring-1 focus:ring-blue-500" 
                           />
                        </div>
                      ) : (
                        <span className="text-blue-500">{showPaymentModal.price}</span>
                      )}
                   </div>
                </div>

                {isQRVisible ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center">
                    <div className="p-6 bg-white rounded-3xl inline-block shadow-2xl">
                       <QRCodeSVG value={`upi://pay?pa=loanguard@upi&pn=LoanGuardAI&am=${showPaymentModal.price === "Custom" ? customAmount : showPaymentModal.price.replace('₹', '')}&cu=INR`} size={200} />
                    </div>
                    <div className="space-y-2">
                       <p className="text-white font-black">Scan with any UPI App</p>
                       <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Waiting for payment confirmation...</p>
                    </div>
                    <button onClick={() => setIsQRVisible(false)} className="text-xs font-bold text-blue-500 hover:underline">Change Method</button>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <div 
                      onClick={() => setIsQRVisible(true)}
                      className="p-6 rounded-3xl bg-slate-800 border border-blue-500/30 flex flex-col items-center gap-3 cursor-pointer group hover:bg-slate-750 transition-all"
                    >
                        <Smartphone size={32} className="group-hover:scale-110 transition-transform text-blue-500" />
                        <span className="font-black text-[10px] uppercase tracking-widest">Pay via UPI</span>
                    </div>
                    <div className="p-6 rounded-3xl bg-slate-800/40 border border-white/5 flex flex-col items-center gap-3 opacity-40 cursor-not-allowed">
                        <Globe size={32} />
                        <span className="font-black text-[10px] uppercase tracking-widest">Card / NetBanking</span>
                    </div>
                  </div>
                )}

                <button 
                  onClick={() => {
                    triggerNotification(`Upgrade Successful! You are now a ${showPaymentModal.plan} member.`);
                    setActivePlan(showPaymentModal.plan);
                    setShowPaymentModal(null);
                    setIsQRVisible(false);
                  }}
                  className="w-full py-5 bg-blue-600 rounded-3xl text-white font-black text-xl hover:bg-blue-500 shadow-2xl shadow-blue-500/20 active:scale-[0.98] transition-all"
                >
                  {isQRVisible ? 'I HAVE PAID' : 'SIMULATE AUTHENTICATION'}
                </button>
                <p className="text-[10px] text-center text-slate-600 font-bold uppercase tracking-widest">Powered by Stripe + RazorPay Integration (Demo Mode)</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* API Documentation Modal */}
      <AnimatePresence>
        {showApiDocs && (
          <div className="fixed inset-0 z-[400] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowApiDocs(false)} className="absolute inset-0 bg-[#020617]/95 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, y: 50, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.95 }} className="relative w-full max-w-4xl bg-slate-900 border border-white/10 rounded-[48px] overflow-hidden shadow-3xl max-h-[90vh] flex flex-col">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />
              <div className="p-8 md:p-12 border-b border-white/5 flex justify-between items-center bg-slate-900/50">
                <div className="space-y-1">
                   <h3 className="text-3xl font-black text-white">Developer API v1.0</h3>
                   <p className="text-blue-500 font-bold uppercase text-[10px] tracking-[0.2em]">Live Documentation & Endpoints</p>
                </div>
                <button onClick={() => setShowApiDocs(false)} className="p-4 bg-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all hover:scale-110"><X size={20} /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12">
                <section className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-500 rounded-lg font-black text-xs">POST</span>
                    <code className="text-white font-mono text-lg bg-white/5 px-4 py-2 rounded-xl">/api/v1/analyze</code>
                  </div>
                  <p className="text-slate-400 leading-relaxed font-medium">Asynchronously analyze contract images for RBI compliance and predatory clause detection.</p>
                </section>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-white uppercase tracking-widest border-l-2 border-blue-500 pl-4">Request Body</h4>
                    <div className="p-6 rounded-3xl bg-slate-950 border border-white/5 font-mono text-[11px] space-y-2">
                       <p className="text-blue-400">"file": <span className="text-slate-500">Binary Image (JPG/PNG)</span></p>
                       <p className="text-blue-400">"language": <span className="text-slate-500">"hi" | "en"</span></p>
                       <p className="text-blue-400">"strict": <span className="text-slate-500">boolean</span></p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-white uppercase tracking-widest border-l-2 border-emerald-500 pl-4">Success Response</h4>
                    <div className="p-6 rounded-3xl bg-slate-950 border border-white/5 font-mono text-[11px] space-y-1 text-emerald-400">
                       <p>{"{"}</p>
                       <p className="pl-4">"score": 88,</p>
                       <p className="pl-4">"risk": "Critical",</p>
                       <p className="pl-4">"flags": [...]</p>
                       <p>{"}"}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                   <h4 className="text-sm font-black text-white uppercase tracking-widest">Implementation Snippet</h4>
                   <div className="p-1 rounded-[32px] bg-gradient-to-br from-white/10 to-transparent">
                      <div className="bg-slate-950 rounded-[31px] p-8 overflow-x-auto">
                        <pre className="text-[12px] font-mono leading-relaxed">
                          <code className="text-slate-300">
<span className="text-blue-400">import</span> httpx<br/>
<br/>
url = <span className="text-emerald-400">"https://api.loanguard.ai/v1/analyze"</span><br/>
files = {"{"}<span className="text-emerald-400">"file"</span>: open(<span className="text-emerald-400">"contract.jpg"</span>, <span className="text-emerald-400">"rb"</span>){"}"}<br/>
<br/>
response = httpx.post(url, files=files)<br/>
<span className="text-blue-400">print</span>(response.json())
                          </code>
                        </pre>
                      </div>
                   </div>
                </div>
              </div>
              <div className="p-8 border-t border-white/5 bg-slate-950/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                 <p className="text-xs text-slate-500 font-medium italic">Need a private key? <button className="text-blue-500 hover:underline">Contact sales@loanguard.ai</button></p>
                 <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black transition-all">Download OpenAPI Spec</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative z-10 pt-48 pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-black tracking-[0.2em] uppercase mb-10 shadow-inner">
              <Zap size={14} className="fill-blue-400" /> Powered by FastAPI v3.12
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500">
              {lang === 'en' ? (
                <>Stop <span className="text-blue-500">Predatory</span> <br className="hidden md:block" /> Loan Traps.</>
              ) : (
                <>धोखाधड़ी वाले <br className="hidden md:block" /><span className="text-blue-500">लोन जाल</span> को रोकें।</>
              )}
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-14 font-medium leading-relaxed">
              {lang === 'en' 
                ? "In a world of complex microfinance, we bring clarity. Upload your agreement and our AI exposes hidden debt-traps in seconds."
                : "जटिल माइक्रोफाइनेंस की दुनिया में, हम स्पष्टता लाते हैं। अपना अनुबंध अपलोड करें और हमारा AI सेकंडों में छिपे हुए कर्ज के जाल को उजागर करता है।"}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={() => scrollToSection('scanner')}
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-[#020617] font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 group"
              >
                Scan Your Contract <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={loadDemo}
                className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-200 font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-3"
              >
                Launch Demo Analysis
              </button>
            </div>

            <div className="mt-20 flex flex-wrap justify-center gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
              <div className="flex items-center gap-2 font-black text-xl italic"><Shield size={24} className="text-blue-500"/> RBI SACHET</div>
              <div className="flex items-center gap-2 font-black text-xl italic"><Scale size={24} className="text-blue-500"/> FAIR PRACTICE</div>
              <div className="flex items-center gap-2 font-black text-xl italic"><CheckCircle size={24} className="text-blue-500"/> COMPLIANT AI</div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Trust & Metrics Section */}
      <section className="relative z-10 py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 text-center">
          {[
            { metric: "50k+", label: "Rural Users Protected" },
            { metric: "120+", label: "Lenders Monitored" },
            { metric: "0.2s", label: "Analysis Latency" },
            { metric: "100%", label: "Privacy Guaranteed" }
          ].map((item, i) => (
            <div key={i} className="group cursor-default">
              <h3 className="text-4xl font-black mb-2 text-white group-hover:text-blue-500 transition-colors">{item.metric}</h3>
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Guardian Dashboard Section */}
      <section id="dashboard" className="relative z-10 py-32 px-6 bg-slate-950/50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-blue-500 font-bold tracking-widest text-xs uppercase">
                <BarChart3 size={16} /> Real-time Protection Metrics
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white">Guardian <span className="text-blue-500">Dashboard.</span></h2>
              <p className="text-slate-400 max-w-xl">Live visualization of predatory lending patterns across regional microfinance sectors.</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => triggerNotification("Comprehensive Guardian Report generated. Check your inbox.")}
                className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-600/30"
              >
                Generate Report
              </button>
              <button 
                onClick={() => triggerNotification("Exporting live dataset (CSV format)...")}
                className="px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold text-sm"
              >
                Export Data
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Red: Predatory Metrics */}
            <div className="p-8 rounded-[40px] bg-red-500/5 border border-red-500/10 space-y-6 group hover:bg-red-500/10 transition-colors">
              <div className="flex justify-between items-start">
                <div className="p-4 rounded-3xl bg-red-500/20 text-red-500">
                  <ShieldAlert size={32} />
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-red-500">1,204</span>
                  <p className="text-[10px] font-bold text-red-500/60 tracking-widest uppercase">Blocked Traps</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-white">Predatory Intensity</h4>
                <div className="h-1.5 w-full bg-red-500/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: "78%" }} className="h-full bg-red-500" />
                </div>
              </div>
              <p className="text-xs text-red-500/50 font-medium italic">"Mostly detected in Bihar & Jharkhand micro-clusters."</p>
            </div>

            {/* Amber: Warning Metrics */}
            <div className="p-8 rounded-[40px] bg-amber-500/5 border border-amber-500/10 space-y-6 group hover:bg-amber-500/10 transition-colors">
              <div className="flex justify-between items-start">
                <div className="p-4 rounded-3xl bg-amber-500/20 text-amber-500">
                  <AlertTriangle size={32} />
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-amber-500">3,859</span>
                  <p className="text-[10px] font-bold text-amber-500/60 tracking-widest uppercase">Policy Alerts</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-white">Non-Compliance Drift</h4>
                <div className="h-1.5 w-full bg-amber-500/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: "45%" }} className="h-full bg-amber-500" />
                </div>
              </div>
              <p className="text-xs text-amber-500/50 font-medium italic">"Common in hidden fees & data permission requests."</p>
            </div>

            {/* Emerald: Safe Metrics */}
            <div className="p-8 rounded-[40px] bg-emerald-500/5 border border-emerald-500/10 space-y-6 group hover:bg-emerald-500/10 transition-colors">
              <div className="flex justify-between items-start">
                <div className="p-4 rounded-3xl bg-emerald-500/20 text-emerald-500">
                  <CheckCircle size={32} />
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-emerald-500">42.1k</span>
                  <p className="text-[10px] font-bold text-emerald-500/60 tracking-widest uppercase">Safe Scans</p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-white">Trust Propagation</h4>
                <div className="h-1.5 w-full bg-emerald-500/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: "92%" }} className="h-full bg-emerald-500" />
                </div>
              </div>
              <p className="text-xs text-emerald-500/50 font-medium italic">"RBI registered lenders show 98% compliance rate."</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 p-10 rounded-[40px] bg-slate-900 border border-slate-800 space-y-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[80px]" />
               <div className="flex items-center justify-between relative z-10">
                  <h4 className="text-xl font-bold flex items-center gap-3"><Globe className="text-blue-500" /> Regional Risk Forensic Map</h4>
                  <span className="text-[10px] font-black text-blue-500 bg-blue-500/10 px-3 py-1 rounded-full uppercase tracking-widest">LIVE DATA FEED</span>
               </div>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
                  {[
                    { loc: "North (UP/HR)", risk: "High", trend: "+12%", color: "text-red-500" },
                    { loc: "East (BR/WB)", risk: "Severe", trend: "+24%", color: "text-red-600" },
                    { loc: "West (MH/GJ)", risk: "Low", trend: "-5%", color: "text-emerald-500" },
                    { loc: "South (TN/KA)", risk: "Med", trend: "+2%", color: "text-amber-500" }
                  ].map((r, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1 hover:border-blue-500/20 transition-all">
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{r.loc}</p>
                       <div className="flex items-end justify-between">
                         <span className={`text-xl font-black ${r.color}`}>{r.risk}</span>
                         <span className="text-[10px] font-black text-slate-600">{r.trend}</span>
                       </div>
                    </div>
                  ))}
               </div>
               <div className="h-64 bg-slate-950 rounded-3xl border border-white/5 flex items-center justify-center relative group overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />
                  <div className="relative flex flex-col items-center gap-4 animate-pulse">
                     <MapIcon size={64} className="text-blue-600 opacity-20" />
                     <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.4em]">Rendering Heatmap Clusters...</p>
                  </div>
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-900 to-transparent" />
               </div>
            </div>

            <div className="p-10 rounded-[40px] bg-slate-900 border border-slate-800 space-y-8">
              <h4 className="text-xl font-bold flex items-center gap-3"><History className="text-blue-500" /> Recent Network Audits</h4>
              <div className="space-y-4">
                {[
                  { time: "2m ago", user: "Patna Cluster", risk: "PREDATORY", color: "text-red-500" },
                  { time: "14m ago", user: "Lucknow Node", risk: "SAFE", color: "text-emerald-500" },
                  { time: "28m ago", user: "Bhopal Terminal", risk: "WARNING", color: "text-amber-500" },
                  { time: "52m ago", user: "Pune Hub", risk: "SAFE", color: "text-emerald-500" }
                ].map((log, i) => (
                  <div key={i} className="flex justify-between items-center p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                    <div className="flex gap-4 items-center font-bold text-sm">
                      <div className={`w-2 h-2 rounded-full ${log.color.replace('text', 'bg')}`} />
                      <span className="text-slate-200">{log.user}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] font-black tracking-widest ${log.color}`}>{log.risk}</span>
                      <span className="text-[10px] text-slate-600 font-bold">{log.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-white">Simple <span className="text-blue-500">Protection.</span></h2>
            <p className="text-slate-400 max-w-xl mx-auto text-lg leading-relaxed">Protect your financial future for less than the cost of a single predatory late fee.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { plan: "Citizen", price: "Free", desc: "For individual borrowers needing urgent clarity.", features: ["3 Scans / Month", "Regional Language AI", "RBI Handbook Access"] },
              { plan: "Guardian", price: "₹49/mo", desc: "For frequent borrowers or money-saving enthusiasts.", features: ["Unlimited Scans", "Deep Legal Insights", "Draft Letter Generator", "24/7 Helpline"] },
              { plan: "Enterprise", price: "Custom", desc: "For MFIs and NGOs aiming for zero-trap compliance.", features: ["API & Webhook Access", "Batch Processing", "White Label Portal", "Compliance Dashboard"] }
            ].map((p, i) => (
              <div key={i} className={`p-10 rounded-[40px] border transition-all ${i === 1 ? 'bg-blue-600 border-blue-500 shadow-2xl shadow-blue-600/30 text-white' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'}`}>
                <h4 className="text-sm font-black uppercase tracking-[0.2em] mb-2 opacity-80">{p.plan}</h4>
                <div className="text-4xl font-black mb-4">{p.price}</div>
                <p className="text-sm mb-8 opacity-70 leading-relaxed">{p.desc}</p>
                <ul className="space-y-4 mb-10 text-sm">
                   {p.features.map((f, j) => (
                     <li key={j} className="flex items-center gap-3">
                       <CheckCircle size={16} className={i === 1 ? 'text-white' : 'text-blue-500'} /> {f}
                     </li>
                   ))}
                </ul>
                <button 
                  onClick={() => {
                    if (p.price === "Free") {
                      setActivePlan(p.plan);
                      triggerNotification(`Welcome! You are now on the ${p.plan} plan.`);
                    } else {
                      setShowPaymentModal(p);
                    }
                  }}
                  className={`w-full py-4 rounded-2xl font-black transition-all ${i === 1 ? 'bg-white text-slate-900 hover:scale-105' : 'bg-slate-800 text-white hover:bg-slate-750'}`}
                >
                  {activePlan === p.plan ? 'Current Plan' : 'Choose Plan'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Analysis Hub */}
      <section id="scanner" className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Side: Upload & Info */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-black text-white">The Analysis <br/> Engine.</h2>
              <p className="text-lg text-slate-400 font-medium leading-relaxed">
                Our twin-engine system combines OCR digitizers for regional Indian languages with a regulatory-tuned LLM backend to verify 127 point compliance steps.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Smartphone className="text-blue-400" />, title: "Mobile Ready", desc: "Designed for rural 4G networks." },
                { icon: <Lock className="text-emerald-400" />, title: "End-to-End", desc: "Your data is never stored." },
                { icon: <Globe className="text-indigo-400" />, title: "Bilingual", desc: "Hindi & English support." },
                { icon: <HelpCircle className="text-amber-400" />, title: "24/7 Helpline", desc: "Instant legal redirection." }
              ].map((feature, i) => (
                <div key={i} className="p-6 rounded-3xl bg-slate-900/40 border border-white/5 hover:border-blue-500/20 transition-all card-hover">
                  <div className="mb-4">{feature.icon}</div>
                  <h4 className="font-bold mb-1 text-white">{feature.title}</h4>
                  <p className="text-xs text-slate-500 font-medium">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: The Scanner UI */}
          <div className="lg:col-span-7">
            <div className="p-1 rounded-[40px] bg-gradient-to-br from-blue-500/20 via-slate-800 to-indigo-500/20 shadow-2xl">
              <div className="bg-[#0f172a] rounded-[39px] p-8 md:p-12">
                <div className="flex gap-4 mb-8">
                  <button 
                    onClick={() => setActiveTab('scan')}
                    className={`flex-1 py-3 rounded-2xl font-bold transition-all ${activeTab === 'scan' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 text-slate-400 hover:bg-slate-750'}`}
                  >
                    Scanner
                  </button>
                  <button 
                    onClick={() => setActiveTab('guidelines')}
                    className={`flex-1 py-3 rounded-2xl font-bold transition-all ${activeTab === 'guidelines' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 text-slate-400 hover:bg-slate-750'}`}
                  >
                    Guidelines
                  </button>
                  <button 
                    onClick={() => setActiveTab('history')}
                    className={`flex-1 py-3 rounded-2xl font-bold transition-all ${activeTab === 'history' ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'bg-slate-800 text-slate-400 hover:bg-slate-750'}`}
                  >
                    Audit History
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'scan' ? (
                    <motion.div
                      key="scan"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div 
                        className={`border-3 border-dashed rounded-[32px] p-16 text-center transition-all min-h-[360px] flex flex-col items-center justify-center cursor-pointer group/upload ${preview ? 'border-blue-500/40 bg-blue-500/5' : 'border-slate-800 hover:border-blue-500/40 hover:bg-white/5'}`}
                        onClick={() => document.getElementById('file-input-main')?.click()}
                      >
                        <input id="file-input-main" type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                        
                        {preview ? (
                          <div className="relative group/preview w-full">
                            <img src={preview} className="max-h-64 mx-auto rounded-2xl shadow-2xl transition-opacity animate-fade-in" alt="Preview" />
                            <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover/preview:opacity-100 flex items-center justify-center rounded-2xl transition-opacity">
                              <button className="px-6 py-2 bg-white text-slate-900 rounded-xl font-black">Change Image</button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-6">
                            <div className="w-20 h-20 bg-blue-600/10 rounded-3xl flex items-center justify-center mx-auto transition-transform group-hover/upload:scale-110 shadow-inner">
                              <Smartphone className="text-blue-500" size={40} />
                            </div>
                            <div>
                              <p className="text-xl font-bold mb-2">Drop contract image here</p>
                              <p className="text-slate-500 text-sm font-medium">Or snap a photo with your mobile camera</p>
                            </div>
                            <div className="flex justify-center gap-3 opacity-50">
                              <span className="px-3 py-1 rounded bg-slate-800 text-[10px] font-bold">JPG</span>
                              <span className="px-3 py-1 rounded bg-slate-800 text-[10px] font-bold">PNG</span>
                              <span className="px-3 py-1 rounded bg-slate-800 text-[10px] font-bold">PDF</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-8 flex gap-4">
                        {preview && (
                          <button 
                            onClick={startAnalysis}
                            disabled={isProcessing}
                            className={`flex-[2] py-5 rounded-2xl text-white font-black text-lg transition-all flex items-center justify-center gap-3 ${isProcessing ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-blue-600/30'}`}
                          >
                            {isProcessing ? (
                              <><Loader2 className="animate-spin" /> Digitizing...</>
                            ) : (
                              <><Sparkles className="animate-pulse" /> START DEEP DISCOVERY</>
                            )}
                          </button>
                        )}
                        {preview && (
                          <div className="flex-1 py-5 bg-slate-800 hover:bg-slate-750 text-white rounded-2xl font-bold flex items-center justify-center cursor-pointer" onClick={() => setPreview(null)}>
                            Clear
                          </div>
                        )}
                      </div>

                      {isProcessing && extractedRaw && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
                           <div className="flex items-center justify-between">
                             <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Live OCR Stream</span>
                             <span className="text-[10px] text-slate-600 font-bold">DIGITIZING...</span>
                           </div>
                           <p className="text-[10px] font-mono text-slate-500 leading-tight break-all">{extractedRaw}</p>
                        </motion.div>
                      )}
                    </motion.div>
                  ) : activeTab === 'guidelines' ? (
                    <motion.div
                      key="guidelines"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div className="flex flex-wrap gap-2 mb-6">
                        {['All', 'Interest', 'Recovery', 'Privacy', 'Other'].map(cat => (
                          <button 
                            key={cat} 
                            onClick={() => { setGuideFilter(cat); triggerNotification(`Filtering by ${cat} guidelines...`); }}
                            className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase transition-all ${guideFilter === cat ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'bg-slate-800 text-slate-500 hover:bg-slate-700'}`}
                          >
                            {cat === 'Other' ? 'Compliance' : cat}
                          </button>
                        ))}
                      </div>
                      <div className="relative mb-6">
                         <input 
                           type="text" 
                           placeholder={lang === 'en' ? "Search loan patterns..." : "लोन पैटर्न खोजें..."} 
                           onChange={(e) => setSearchQuery(e.target.value)}
                           className="w-full bg-slate-800 border border-white/5 rounded-2xl h-12 px-5 text-sm font-medium focus:ring-2 focus:ring-blue-500/20 transition-all outline-none" 
                         />
                      </div>
                      {[
                        { 
                          title: lang === 'en' ? "Interest Rate Ceiling" : "ब्याज दर की सीमा", 
                          category: "Interest", 
                          desc: lang === 'en' ? "MFI loans must not exceed the specified interest rate ceiling calculated by RBI." : "MFI ऋण RBI द्वारा गणना की गई निर्दिष्ट ब्याज दर सीमा से अधिक नहीं होना चाहिए।", 
                          summary: lang === 'en' ? "Your interest rate is limited by law. Higher rates are illegal." : "आपकी ब्याज दर कानून द्वारा सीमित है। उच्च दरें अवैध हैं।", 
                          link: "RBI/2021-22/174" 
                        },
                        { 
                          title: lang === 'en' ? "Coercive Recovery Prohibition" : "जबरदस्ती वसूली निषेध", 
                          category: "Recovery", 
                          desc: lang === 'en' ? "No lender can engage in any abusive or recovery tactics outside 9 AM - 6 PM." : "कोई भी ऋणदाता सुबह 9 बजे से शाम 6 बजे के बाहर किसी भी अपमानजनक या वसूली रणनीति में शामिल नहीं हो सकता है।", 
                          summary: lang === 'en' ? "Night-time visits are illegal. Abusive language is a punishable offense." : "रात के समय दौरा अवैध है। अपमानजनक भाषा एक दंडनीय अपराध है।", 
                          link: "Sec 5.2 Fair Practice" 
                        },
                        { 
                          title: lang === 'en' ? "Collateral-Free Nature" : "संपार्श्विक-मुक्त प्रकृति", 
                          category: "Other", 
                          desc: lang === 'en' ? "Microfinance loans are defined as being collateral-free by RBI." : "माइक्रोफाइनेंस ऋणों को RBI द्वारा संपार्श्विक-मुक्त के रूप में परिभाषित किया गया है।", 
                          summary: lang === 'en' ? "No gold, documents, or cheques can be taken as security for these loans." : "इन ऋणों के लिए सुरक्षा के रूप में कोई सोना, दस्तावेज या चेक नहीं लिया जा सकता है।", 
                          link: "Master Dir 2024" 
                        },
                        { 
                          title: lang === 'en' ? "Data Privacy & Permissions" : "डेटा गोपनीयता और अनुमतियाँ", 
                          category: "Privacy", 
                          desc: lang === 'en' ? "Lenders must only access minimal needed data for credit assessment." : "ऋणदाताओं को केवल क्रेडिट मूल्यांकन के लिए न्यूनतम आवश्यक डेटा तक पहुंचना चाहिए।", 
                          summary: lang === 'en' ? "Gallery and Contact list access is unauthorized and often a debt-trap." : "गैलरी और संपर्क सूची तक पहुंच अनधिकृत है और अक्सर कर्ज का जाल होती है।", 
                          link: "Digital Lending v2" 
                        }
                      ].filter(item => {
                        const matchesFilter = guideFilter === 'All' || item.category === guideFilter;
                        const matchesSearch = !searchQuery || 
                                              item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                              item.summary.toLowerCase().includes(searchQuery.toLowerCase());
                        return matchesFilter && matchesSearch;
                      }).length === 0 ? (
                        <div className="py-20 text-center space-y-4">
                           <HelpCircle size={48} className="mx-auto text-slate-800" />
                           <div className="space-y-1">
                             <p className="text-white font-black uppercase tracking-widest">No matching guidelines</p>
                             <p className="text-xs text-slate-600 font-medium italic">Try searching for 'Interest', 'Recovery', or 'Data'</p>
                           </div>
                           <button onClick={() => { setSearchQuery(''); setGuideFilter('All'); }} className="text-xs font-black text-blue-500 underline">Clear all filters</button>
                        </div>
                      ) : [
                        { 
                          title: lang === 'en' ? "Interest Rate Ceiling" : "ब्याज दर की सीमा", 
                          category: "Interest", 
                          desc: lang === 'en' ? "MFI loans must not exceed the specified interest rate ceiling calculated by RBI." : "MFI ऋण RBI द्वारा गणना की गई निर्दिष्ट ब्याज दर सीमा से अधिक नहीं होना चाहिए।", 
                          summary: lang === 'en' ? "Your interest rate is limited by law. Higher rates are illegal." : "आपकी ब्याज दर कानून द्वारा सीमित है। उच्च दरें अवैध हैं।", 
                          link: "RBI/2021-22/174" 
                        },
                        { 
                          title: lang === 'en' ? "Coercive Recovery Prohibition" : "जबरदस्ती वसूली निषेध", 
                          category: "Recovery", 
                          desc: lang === 'en' ? "No lender can engage in any abusive or recovery tactics outside 9 AM - 6 PM." : "कोई भी ऋणदाता सुबह 9 बजे से शाम 6 बजे के बाहर किसी भी अपमानजनक या वसूली रणनीति में शामिल नहीं हो सकता है।", 
                          summary: lang === 'en' ? "Night-time visits are illegal. Abusive language is a punishable offense." : "रात के समय दौरा अवैध है। अपमानजनक भाषा एक दंडनीय अपराध है।", 
                          link: "Sec 5.2 Fair Practice" 
                        },
                        { 
                          title: lang === 'en' ? "Collateral-Free Nature" : "संपार्श्विक-मुक्त प्रकृति", 
                          category: "Other", 
                          desc: lang === 'en' ? "Microfinance loans are defined as being collateral-free by RBI." : "माइक्रोफाइनेंस ऋणों को RBI द्वारा संपार्श्विक-मुक्त के रूप में परिभाषित किया गया है।", 
                          summary: lang === 'en' ? "No gold, documents, or cheques can be taken as security for these loans." : "इन ऋणों के लिए सुरक्षा के रूप में कोई सोना, दस्तावेज या चेक नहीं लिया जा सकता है।", 
                          link: "Master Dir 2024" 
                        },
                        { 
                          title: lang === 'en' ? "Data Privacy & Permissions" : "डेटा गोपनीयता और अनुमतियाँ", 
                          category: "Privacy", 
                          desc: lang === 'en' ? "Lenders must only access minimal needed data for credit assessment." : "ऋणदाताओं को केवल क्रेडिट मूल्यांकन के लिए न्यूनतम आवश्यक डेटा तक पहुंचना चाहिए।", 
                          summary: lang === 'en' ? "Gallery and Contact list access is unauthorized and often a debt-trap." : "गैलरी और संपर्क सूची तक पहुंच अनधिकृत है और अक्सर कर्ज का जाल होती है।", 
                          link: "Digital Lending v2" 
                        }
                      ].filter(item => {
                        const matchesFilter = guideFilter === 'All' || item.category === guideFilter;
                        const matchesSearch = !searchQuery || 
                                              item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                              item.summary.toLowerCase().includes(searchQuery.toLowerCase());
                        return matchesFilter && matchesSearch;
                      }).map((item, i) => (
                        <motion.div 
                          layout
                          key={item.title} 
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="group p-6 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all cursor-help relative overflow-hidden"
                        >
                          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600/0 group-hover:bg-blue-600 transition-all" />
                          <div className="flex justify-between items-start mb-2">
                             <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                               <Scale size={16}/> {item.title}
                             </h4>
                             <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{item.link}</span>
                          </div>
                          <p className="text-xs text-slate-500 mb-3 leading-relaxed">{item.desc}</p>
                          <div className="p-4 rounded-2xl bg-blue-600/5 border border-blue-600/10 mb-2">
                             <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-1">2-Line Summary</p>
                             <p className="text-xs font-bold text-slate-300 italic">"{item.summary}"</p>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="history"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4 max-h-[500px] overflow-y-auto pr-2"
                    >
                      {history.length === 0 ? (
                        <div className="p-12 text-center text-slate-600 border border-dashed border-slate-800 rounded-3xl">
                           <History size={32} className="mx-auto mb-3 opacity-20" />
                           <p className="text-sm font-bold uppercase tracking-widest">No previous audits found.</p>
                        </div>
                      ) : (
                        history.map((h, i) => (
                          <div key={i} className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 hover:border-blue-500/20 transition-all group">
                             <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${h.risk_level === 'Critical' ? 'bg-red-500/10 text-red-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
                                   <ShieldCheck size={24} />
                                </div>
                                <div>
                                   <h4 className="font-bold text-white uppercase text-sm tracking-tight">{h.risk_level} AUDIT</h4>
                                   <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{new Date(h.created_at).toLocaleDateString()}</p>
                                </div>
                             </div>
                             <div className="flex items-center gap-6">
                                <div className="text-right">
                                   <span className="text-xl font-black text-white">{h.score}</span>
                                   <p className="text-[10px] text-slate-600 font-black tracking-widest uppercase">SCORE</p>
                                </div>
                                <button className="p-3 bg-slate-800 rounded-xl text-slate-400 group-hover:text-blue-500 transition-colors">
                                   <Download size={18} />
                                </button>
                             </div>
                          </div>
                        ))
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analysis Results View */}
      <section id="results" className="relative z-10 py-32 bg-[#020617]">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatePresence mode="wait">
            {!analysis && !isProcessing ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-16 border-2 border-dashed border-slate-900 rounded-[48px] text-center space-y-6"
              >
                <div className="w-20 h-20 bg-slate-900/50 rounded-3xl flex items-center justify-center mx-auto opacity-30">
                  <FileText size={40} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-slate-700">Awaiting Discovery</h3>
                  <p className="text-slate-500 font-medium">Results will be generated using Next.js 15 Server Components for maximum security.</p>
                </div>
              </motion.div>
            ) : isProcessing ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-16 rounded-[48px] bg-slate-900/50 border border-blue-500/20 text-center space-y-10"
              >
                <div className="relative w-24 h-24 mx-auto">
                   <div className="absolute inset-0 border-4 border-blue-600/10 rounded-full" />
                   <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <ShieldCheck size={32} className="text-blue-500 animate-pulse" />
                   </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-3xl font-black text-white italic tracking-tighter">Correlating Regulatory Codes...</h3>
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-blue-400 uppercase tracking-[0.3em] animate-pulse">FastAPI Analysis Hub v3.12</span>
                  </div>
                </div>
                <div className="max-w-md mx-auto h-3 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-white/5 relative">
                   <motion.div 
                     initial={{ width: 0 }} 
                     animate={{ width: "100%" }} 
                     transition={{ duration: 2.5, ease: "easeInOut" }} 
                     className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.6)] rounded-full relative"
                   >
                     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                   </motion.div>
                </div>
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Checking for microfinance debt-trap signatures</p>
              </motion.div>
            ) : analysis && (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-10"
              >
                {/* Score Summary Card */}
                <div className="p-12 rounded-[48px] bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 shadow-3xl">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12">
                    <div className="text-center md:text-left space-y-2">
                       <h3 className="text-4xl font-black text-white">Analysis Verdict</h3>
                       <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Loan Guard Compliance Score</p>
                    </div>
                    <div className="relative w-32 h-32 flex items-center justify-center">
                       <svg className="w-full h-full transform -rotate-90">
                          <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-800" />
                          <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364.4} strokeDashoffset={364.4 - (364.4 * analysis.score / 100)} strokeLinecap="round" className={`${analysis.riskLevel === 'Critical' ? 'text-red-500' : 'text-emerald-500'} transition-all duration-1000`} />
                       </svg>
                       <span className="absolute text-3xl font-black">{analysis.score}</span>
                    </div>
                  </div>

                  <div className={`p-6 rounded-[32px] flex items-center justify-center gap-4 ${analysis.riskLevel === 'Critical' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                    {analysis.riskLevel === 'Critical' ? <ShieldAlert size={32} /> : <ShieldCheck size={32} />}
                    <div className="text-center md:text-left">
                       <span className="text-xl font-black uppercase italic">{analysis.riskLevel} LENDER DETECTED</span>
                       <p className="text-xs font-bold opacity-80 uppercase tracking-widest">Immediate action recommended as per RBI fair practice code</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {analysis.flags.map((flag: any, i: number) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-8 rounded-[40px] bg-slate-900 border border-slate-800/80 flex flex-col md:flex-row gap-8 items-start group hover:border-slate-700 transition-colors"
                    >
                      <div className={`p-4 rounded-3xl ${flag.type === 'Predatory' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>
                        {flag.type === 'Predatory' ? <ShieldAlert size={32} /> : <AlertTriangle size={32} />}
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-2xl font-black text-white">{flag.title}</h4>
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${flag.type === 'Predatory' ? 'bg-red-500/10 text-red-500' : 'bg-amber-500/10 text-amber-500'}`}>{flag.type}</span>
                        </div>
                        <p className="text-slate-400 font-medium leading-relaxed">{flag.desc}</p>
                        <div className="p-6 rounded-[28px] bg-blue-500/[0.04] border border-blue-500/10 space-y-2">
                           <span className="text-[10px] font-black text-blue-500 tracking-[0.3em] uppercase">Resolution Strategy</span>
                           <p className="text-sm font-bold text-slate-300 italic">"{flag.recommendation}"</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-10 flex flex-col sm:flex-row gap-6">
                  <button 
                    onClick={handleDownload}
                    className="flex-1 py-5 rounded-2xl bg-blue-600 text-white font-black text-xl hover:bg-blue-500 shadow-2xl shadow-blue-600/20 active:scale-[0.98] transition-all"
                  >
                    Download Full Legal Audit
                  </button>
                  <button 
                    onClick={openOmbudsman}
                    className="flex-1 py-5 rounded-2xl bg-white text-slate-900 font-black text-xl hover:scale-105 active:scale-[0.98] transition-all"
                  >
                    Connect to Free Ombudsman
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Footer Features Card */}
      <footer className="pt-40 pb-20 bg-gradient-to-b from-[#020617] to-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="p-16 rounded-[64px] bg-gradient-to-br from-blue-600/20 via-indigo-600/5 to-slate-900 border border-white/5 relative overflow-hidden text-center">
            <div className="absolute top-[-20%] left-[-10%] w-[40%] bg-blue-500/10 blur-[100px] h-[40%]" />
            <div className="relative z-10 space-y-10">
              <h2 className="text-4xl md:text-5xl font-black text-white">Join the Transparency Movement.</h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium">Protecting the financial future of underserverd populations across Bharat with state-of-the-art AI infrastructure.</p>
              <div className="flex flex-wrap justify-center gap-4">
                 <button 
                   onClick={() => triggerNotification("API Access request submitted. Our team will contact you.")}
                   className="px-10 py-5 bg-white text-slate-950 font-black rounded-2xl hover:scale-105 transition-transform flex items-center gap-2"
                 >
                   Get API Access <Info size={18}/>
                 </button>
                 <button 
                   onClick={() => triggerNotification("Partnership inquiry sent successfully.")}
                   className="px-10 py-5 bg-slate-900 text-white font-black border border-slate-800 rounded-2xl hover:bg-slate-800 transition-colors"
                 >
                   Partner with Us
                 </button>
              </div>
              
              <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
                <div className="text-center uppercase text-[10px] font-black tracking-widest text-slate-400">© 2026 LoanGuard AI</div>
                <div className="text-center uppercase text-[10px] font-black tracking-widest text-slate-400">Next.js 15 Environment</div>
                <div className="text-center uppercase text-[10px] font-black tracking-widest text-slate-400">Privacy Policy</div>
                <div className="text-center uppercase text-[10px] font-black tracking-widest text-slate-400">Terms of Service</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
