
import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import { Camera, Upload, Loader2, Sparkles, FileText, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Scanner = ({ onAnalysisComplete }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async () => {
    if (!preview) return;
    setIsProcessing(true);
    setProgress(0);
    try {
      const result = await Tesseract.recognize(
        preview,
        'eng+hin',
        {
          logger: m => {
            if (m.status === 'recognizing text') {
              setProgress(parseInt(m.progress * 100));
            }
          }
        }
      );
      onAnalysisComplete(result.data.text);
    } catch (error) {
      console.error("OCR Error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setPreview(null);
    setFileName('');
  };

  return (
    <div className="glass-card animate-fade-in" style={{ padding: preview ? '1rem' : '2.5rem' }}>
      {!preview ? (
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            background: 'rgba(59, 130, 246, 0.1)', 
            borderRadius: '24px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: '0 auto 1.5rem'
          }}>
            <Camera size={32} color="var(--accent)" />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Secure Document Scanner</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>We use on-device OCR. Your data never leaves your browser.</p>
          
          <label className="btn-primary pulse-glow" style={{ cursor: 'pointer' }}>
            <Upload size={20} /> Select Contract Image
            <input type="file" style={{ display: 'none' }} accept="image/*" onChange={handleFileUpload} />
          </label>
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          {isProcessing ? (
            <div style={{ padding: '3rem 1rem', textAlign: 'center' }}>
               <Loader2 className="animate-spin" size={48} color="var(--accent)" style={{ margin: '0 auto 1.5rem' }} />
               <h3 style={{ marginBottom: '0.5rem' }}>Digitizing Agreement</h3>
               <p style={{ color: 'var(--text-muted)' }}>Progress: {progress}%</p>
               <div style={{ width: '100%', height: '6px', background: 'var(--glass-border)', borderRadius: '3px', marginTop: '1.5rem' }}>
                 <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} style={{ height: '100%', background: 'var(--accent)', borderRadius: '3px' }} />
               </div>
            </div>
          ) : (
            <>
              <button 
                onClick={reset}
                style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '32px', height: '32px', color: 'white', cursor: 'pointer', zIndex: 10 }}
              >
                <X size={18} />
              </button>
              <img src={preview} alt="preview" style={{ width: '100%', borderRadius: '16px', maxHeight: '300px', objectFit: 'cover', marginBottom: '1.5rem', opacity: 0.8 }} />
              <div style={{ padding: '0 1rem 1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <FileText color="var(--accent)" size={20} />
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{fileName}</span>
                </div>
                <button onClick={startAnalysis} className="btn-primary" style={{ width: '100%' }}>
                  <Sparkles size={20} /> Scan for Predatory Clauses
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
