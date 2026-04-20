
export const ANALYTICS_CATEGORIES = {
  PREDATORY: 'PREDATORY',
  WARNING: 'WARNING',
  SAFE: 'SAFE'
};

const RBI_GUIDELINES = {
  PREPAYMENT: {
    pattern: /(pre[- ]?payment penalty|pre[- ]?payment charges|early repayment fee)/i,
    summary: 'RBI prohibits prepayment penalties on microfinance loans.',
    recommendation: 'Request removal of this clause. It is non-compliant with RBI microfinance regulations.'
  },
  HARASSMENT: {
    pattern: /(any time|outside working hours|visit residence|harassment|contacts during night)/i,
    summary: 'Lenders must follow a strictly defined recovery schedule (9 AM - 6 PM).',
    recommendation: 'Ensure you have the Ombudsman contact details if this occurs.'
  },
  INTEREST: {
    pattern: /(interest rate (exceeding|above) 25|usurious rate|compound daily|monthly 5|annual 60)/i,
    summary: 'Extremely high interest rates or daily compounding may be predatory.',
    recommendation: 'Compare this rate with the RBI capped rates for microfinance institutions.'
  },
  COLLATERAL: {
    pattern: /(collateral|security deposit|pledge|blank cheque|original documents deposit)/i,
    summary: 'Microfinance loans (MFI) are required to be collateral-free.',
    recommendation: 'If this is an MFI loan, this clause is illegal. Check the NBFC-MFI status of the lender.'
  },
  DATA_PRIVACY: {
    pattern: /(sell data|third party access|contacts access|gallery access)/i,
    summary: 'Unauthorized access to phone contacts or gallery is a privacy violation.',
    recommendation: 'Never grant app permissions for contacts or gallery for a loan.'
  },
  TRANSPARENCY: {
    pattern: /(undisclosed charges|hidden fee|processing fee (above|more than) 3)/i,
    summary: 'Hidden fees or high processing charges (typically capped at 3%) are warning signs.',
    recommendation: 'Ask for a Key Fact Statement (KFS) which lists all costs.'
  }
};

export const analyzeContractText = async (text) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const findings = [];
  const lowerText = text.toLowerCase();

  for (const [key, rule] of Object.entries(RBI_GUIDELINES)) {
    if (rule.pattern.test(lowerText)) {
      findings.push({
        clause: key.replace(/_/g, ' '),
        risk: (key === 'PREPAYMENT' || key === 'HARASSMENT' || key === 'DATA_PRIVACY') ? ANALYTICS_CATEGORIES.PREDATORY : ANALYTICS_CATEGORIES.WARNING,
        summary: rule.summary,
        recommendation: rule.recommendation
      });
    }
  }

  if (findings.length === 0 && text.length > 30) {
    findings.push({
      clause: 'General Verification',
      risk: ANALYTICS_CATEGORIES.SAFE,
      summary: 'No immediate predatory patterns matched our database of known RBI violations.',
      recommendation: 'Always verify the lender is registered with RBI as an NBFC or Bank.'
    });
  }

  const predatoryCount = findings.filter(f => f.risk === ANALYTICS_CATEGORIES.PREDATORY).length;
  const warningCount = findings.filter(f => f.risk === ANALYTICS_CATEGORIES.WARNING).length;

  let totalScore = 'Low Risk';
  if (predatoryCount > 0) totalScore = 'High Risk';
  else if (warningCount > 1) totalScore = 'Moderate Risk';

  return {
    score: totalScore,
    scoreValue: predatoryCount > 0 ? 90 : warningCount > 0 ? 45 : 10,
    findings
  };
};
