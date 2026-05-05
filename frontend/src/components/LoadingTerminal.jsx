import { useState, useEffect } from 'react';

const phrases = [
  'Initializing recon modules...',
  'Scanning target infrastructure...',
  'Resolving DNS records...',
  'Querying WHOIS databases...',
  'Analyzing SSL certificates...',
  'Enumerating subdomains...',
  'Fingerprinting technology stack...',
  'Checking security headers...',
  'Parsing robots.txt...',
  'Scanning open ports...',
  'Aggregating OSINT data...',
];

export default function LoadingTerminal({ module = '' }) {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const phrase = module || phrases[currentPhrase % phrases.length];
    if (charIndex < phrase.length) {
      const timer = setTimeout(() => {
        setDisplayText(phrase.slice(0, charIndex + 1));
        setCharIndex(c => c + 1);
      }, 25);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setCurrentPhrase(c => c + 1);
        setCharIndex(0);
        setDisplayText('');
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [charIndex, currentPhrase, module]);

  return (
    <div className="flex items-center gap-3 py-3 px-4 glass-card mb-3 animate-fade-in">
      <div className="relative w-4 h-4 shrink-0">
        <div className="absolute inset-0 border-2 border-t-[var(--text-green)] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin-slow" />
      </div>
      <span className="text-[var(--text-green)] text-xs">
        {displayText}
        <span className="inline-block w-1.5 h-3.5 ml-0.5 bg-[var(--text-green)] animate-pulse" style={{ verticalAlign: 'text-bottom' }} />
      </span>
    </div>
  );
}
