
import React, { useState } from 'react';
import { Scanner } from './components/Scanner';
import { Results } from './components/Results';
import { analyzeContractText } from './utils/analysisLogic';
import { Shield, Sparkles, Smartphone, FileCheck, Globe, Scale, ExternalLink, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalysis = async (text) => {
    setIsAnalyzing(true);
    const results = await analyzeContractText(text);
    setAnalysis(results);
    setIsAnalyzing(false);
  };

  const loadExample = async (type) => {
    setIsAnalyzing(true);
    const mockTexts = {
      predatory: "This loan agreement includes a 20% pre-payment penalty. Recovery agents may contact the borrower at any time for repayment. Collateral is required in the form of a signed blank cheque. We also have unlimited gallery access.",
      safe: "This is a standard microfinance loan with no prepayment charges. Interest is calculated on a reducing balance basis. Recovery followed as per RBI Fair Practices Code between 9 AM and 6 PM."
    };
    const results = await analyzeContractText(mockTexts[type]);
    setAnalysis(results);
    setIsAnalyzing(false);
  };

  return (
    <div className="container">
      {/* Premium Navigation */}
      <nav style={{ padding: '2rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="pulse-glow" style={{ background: 'var(--accent)', padding: '0.6rem', borderRadius: '16px' }}>
            <Shield color="white" size={28} />
          </div>
          <h1 className="text-gradient" style={{ fontSize: '1.75rem', fontWeight: 800 }}>
            LoanGuard AI
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <div style={{ display: 'none' }} className="desktop-menu">
            <a href="#compliance" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>RBI Standards</a>
            <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, marginLeft: '2rem' }}>Our Mission</a>
          </div>
          <button style={{ background: 'var(--glass)', border: '1px solid var(--glass-border)', color: 'white', padding: '0.6rem 1.2rem', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Menu size={18} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ textAlign: 'center', margin: '6rem 0' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge badge-safe" style={{ marginBottom: '1.5rem', letterSpacing: '0.2em' }}>
            <Sparkles size={14} style={{ marginRight: '0.5rem' }} /> TRUSTED BY 50,000+ BORROWERS
          </span>
          <h1 className="text-gradient" style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: '1', fontWeight: 900 }}>
            Expose Predatory <br/><span className="text-gradient-accent">Loan Clauses.</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
            Our AI engine scans microfinance agreements in seconds to find hidden traps, illegal fees, and privacy violations based on current RBI guidelines.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <button onClick={() => loadExample('predatory')} className="btn-primary" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid var(--danger)', boxShadow: 'none' }}>
              Test Predatory Trap
            </button>
            <button onClick={() => loadExample('safe')} className="btn-primary" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--safe)', border: '1px solid var(--safe)', boxShadow: 'none' }}>
              Check Fair Contract
            </button>
          </div>
        </motion.div>
      </section>

      {/* Feature Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '6rem' }}>
        {[
          { icon: <Globe size={24} />, title: "Regional Engine", desc: "Native support for Hindi, Tamil, Telugu, and English micro-contracts." },
          { icon: <Scale size={24} />, title: "RBI Compliant", desc: "Updated daily with latest Fair Practice Code and Ombudsman regulations." },
          { icon: <Smartphone size={24} />, title: "Privacy First", desc: "Zero data storage. Analysis happens on your device or via secure tunnel." }
        ].map((f, i) => (
          <div key={i} className="glass-card" style={{ padding: '2rem' }}>
             <div style={{ color: 'var(--accent)', marginBottom: '1rem' }}>{f.icon}</div>
             <h3 style={{ marginBottom: '0.75rem' }}>{f.title}</h3>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.desc}</p>
          </div>
        ))}
      </div>

      <main className="main-layout">
        <section>
          <Scanner onAnalysisComplete={handleAnalysis} />
          
          <div className="glass-card" style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <FileCheck color="var(--safe)" /> Current RBI Rules
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {[
                 "Max processing fee: 3% of loan amount.",
                 "Zero penalties for early repayment.",
                 "No coercive recovery between 6 PM - 9 AM.",
                 "Mandatory Key Fact Statement (KFS)."
               ].map((rule, i) => (
                 <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.9rem' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', marginTop: '0.5rem', flexShrink: 0 }} />
                    <p>{rule}</p>
                 </div>
               ))}
               <a href="#" style={{ color: 'var(--accent)', fontSize: '0.85rem', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.5rem' }}>
                 Read Master Direction <ExternalLink size={14} />
               </a>
            </div>
          </div>
        </section>

        <section id="results">
          {isAnalyzing ? (
            <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ position: 'relative', width: '80px', height: '80px', marginBottom: '1.5rem' }}>
                 <div className="animate-spin" style={{ position: 'absolute', width: '100%', height: '100%', border: '4px solid var(--glass-border)', borderTopColor: 'var(--accent)', borderRadius: '50%' }}></div>
                 <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
                    <Shield size={32} color="var(--accent)" />
                 </div>
              </div>
              <h3>Analyzing Clauses</h3>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Matching text against RBI guideline database...</p>
            </div>
          ) : analysis ? (
            <Results analysis={analysis} />
          ) : (
            <div className="glass-card" style={{ height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: 'var(--text-muted)', textAlign: 'center', borderStyle: 'dashed' }}>
              <Sparkles size={48} style={{ marginBottom: '1rem', opacity: 0.3 }} />
              <h3>Awaiting Analysis</h3>
              <p style={{ maxWidth: '300px', marginTop: '0.5rem' }}>Upload a contract image on the left to start the deep-scan process.</p>
            </div>
          )}
        </section>
      </main>

      {/* Process Flow Section */}
      <section style={{ margin: '8rem 0', textAlign: 'center' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '4rem' }}>How LoanGuard Protects You</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem' }}>
          {[
            { step: "01", title: "Upload", desc: "Snap a photo of your loan agreement document." },
            { step: "02", title: "Extract", desc: "Our on-device OCR converts image to readable text." },
            { step: "03", title: "Analyze", desc: "AI matches text against 50+ RBI microfinance guidelines." },
            { step: "04", title: "Report", desc: "Get a simple risk score and expert recommendations." }
          ].map((s, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <div style={{ fontSize: '5rem', fontWeight: 900, opacity: 0.05, position: 'absolute', top: '-40px', left: '50%', transform: 'translateX(-50%)', zIndex: 0 }}>{s.step}</div>
              <h3 style={{ marginBottom: '1rem', position: 'relative', zIndex: 1 }}>{s.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', position: 'relative', zIndex: 1 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ marginTop: '8rem', padding: '4rem 0', borderTop: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <Shield color="var(--accent)" size={24} />
              <h3 className="text-gradient" style={{ fontWeight: 800 }}>LoanGuard AI</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Protecting the financial future of rural India through AI-driven transparency.</p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.25rem' }}>Resources</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>RBI Sachet Portal</li>
              <li>Know Your Rights</li>
              <li>Complaint Help</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.25rem' }}>Legal</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Legal Disclaimer</li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          <p>© 2026 LoanGuard AI. Built with ❤️ for financial inclusion.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
