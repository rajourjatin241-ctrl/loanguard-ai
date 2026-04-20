
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldAlert, AlertTriangle, Info, ArrowRight, TrendingUp } from 'lucide-react';
import { ANALYTICS_CATEGORIES } from '../utils/analysisLogic';

export const Results = ({ analysis }) => {
  if (!analysis) return null;

  const getRiskIcon = (risk) => {
    switch (risk) {
      case ANALYTICS_CATEGORIES.PREDATORY: return <ShieldAlert color="var(--danger)" size={24} />;
      case ANALYTICS_CATEGORIES.WARNING: return <AlertTriangle color="var(--warning)" size={24} />;
      default: return <ShieldCheck color="var(--safe)" size={24} />;
    }
  };

  const getBadgeClass = (risk) => {
    switch (risk) {
      case ANALYTICS_CATEGORIES.PREDATORY: return 'badge-danger';
      case ANALYTICS_CATEGORIES.WARNING: return 'badge-warning';
      default: return 'badge-safe';
    }
  };

  const riskColor = analysis.score === 'High Risk' ? 'var(--danger)' : 
                   analysis.score === 'Moderate Risk' ? 'var(--warning)' : 'var(--safe)';

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-card" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Stability Score</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Based on 6-point RBI Compliance Check</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className={`badge ${analysis.score === 'High Risk' ? 'badge-danger' : analysis.score === 'Moderate Risk' ? 'badge-warning' : 'badge-safe'}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
              {analysis.score}
            </span>
          </div>
        </div>

        {/* Score Meter */}
        <div style={{ width: '100%', height: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', position: 'relative', marginBottom: '1rem' }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${100 - analysis.scoreValue}%` }}
            style={{ 
              height: '100%', 
              background: `linear-gradient(90deg, var(--safe), var(--warning), var(--danger))`, 
              borderRadius: '6px',
              maxWidth: '100%'
            }}
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>Predatory</span>
          <span>Moderate</span>
          <span>Compliant</span>
        </div>
      </div>

      <h4 style={{ color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em', marginTop: '1rem' }}>Detailed Findings</h4>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {analysis.findings.map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card"
            style={{ padding: '1.5rem', borderLeft: `4px solid ${getRiskIcon(item.risk).props.color}` }}
          >
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                borderRadius: '12px', 
                background: 'rgba(255,255,255,0.03)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {getRiskIcon(item.risk)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <h4 style={{ textTransform: 'capitalize' }}>{item.clause}</h4>
                  <span className={`badge ${getBadgeClass(item.risk)}`} style={{ fontSize: '0.65rem' }}>{item.risk}</span>
                </div>
                
                <p style={{ fontSize: '0.95rem', fontWeight: '500', marginBottom: '1rem', color: 'var(--text-main)' }}>
                  {item.summary}
                </p>
                
                <div style={{ 
                  background: 'rgba(59, 130, 246, 0.05)', 
                  padding: '1rem', 
                  borderRadius: '12px', 
                  border: '1px solid rgba(59, 130, 246, 0.1)' 
                }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600', marginBottom: '0.25rem' }}>
                    ADVISORY
                  </p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {item.recommendation}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card" style={{ background: 'var(--accent)', color: 'white', marginTop: '2rem' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>Talk to a Legal Expert</h3>
        <p style={{ marginBottom: '1.5rem', opacity: 0.9 }}>Get a free 15-minute consultation to discuss these predatory clauses.</p>
        <button style={{ 
          background: 'white', 
          color: 'var(--accent)', 
          border: 'none', 
          padding: '1rem 2rem', 
          borderRadius: '12px', 
          fontWeight: '700',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          cursor: 'pointer'
        }}>
          Book Consultation <TrendingUp size={18} />
        </button>
      </div>
    </div>
  );
};
