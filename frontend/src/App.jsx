import { useState, useCallback, useEffect, useRef } from 'react';
import {
  FiTarget, FiUser, FiTerminal, FiActivity, FiZap, FiSearch,
  FiGlobe, FiDatabase, FiMapPin, FiLock, FiGrid, FiShield,
  FiCpu, FiFileText, FiWifi, FiAlertTriangle, FiGithub, FiDownload,
  FiCommand,
} from 'react-icons/fi';
import WhoisResult from './components/WhoisResult';
import DNSResult from './components/DNSResult';
import GeoMap from './components/GeoMap';
import SSLResult from './components/SSLResult';
import SubdomainResult from './components/SubdomainResult';
import HeadersResult from './components/HeadersResult';
import BreachResult from './components/BreachResult';
import GitHubProfile from './components/GitHubProfile';
import GravatarCard from './components/GravatarCard';
import ReportButton from './components/ReportButton';
import LoadingTerminal from './components/LoadingTerminal';
import TechStackResult from './components/TechStackResult';
import RobotsResult from './components/RobotsResult';
import PortScanResult from './components/PortScanResult';
import ScanHistory from './components/ScanHistory';
import MatrixBackground from './components/MatrixBackground';
import Footer from './components/Footer';
import {
  fetchWhois, fetchDNS, fetchGeoIP, fetchSSL, fetchSubdomains,
  fetchHeaders, fetchBreach, fetchGitHub, fetchTechStack,
  fetchRobots, fetchPortScan,
} from './api';

// ─── Scan History Helpers ────────────────────────────────────────────────
function loadHistory() {
  try { return JSON.parse(localStorage.getItem('osintool_history') || '[]'); } catch { return []; }
}
function saveHistory(h) {
  localStorage.setItem('osintool_history', JSON.stringify(h.slice(0, 15)));
}

// ─── Domain Tabs Config ──────────────────────────────────────────────────
const DOMAIN_TABS = [
  { key: 'all',        label: 'All',        icon: <FiSearch size={11} /> },
  { key: 'whois',      label: 'WHOIS',      icon: <FiGlobe size={11} /> },
  { key: 'dns',        label: 'DNS',        icon: <FiDatabase size={11} /> },
  { key: 'geoip',      label: 'GeoIP',      icon: <FiMapPin size={11} /> },
  { key: 'ssl',        label: 'SSL',        icon: <FiLock size={11} /> },
  { key: 'headers',    label: 'Headers',    icon: <FiShield size={11} /> },
  { key: 'subdomains', label: 'Subdomains', icon: <FiGrid size={11} /> },
  { key: 'techstack',  label: 'Tech',       icon: <FiCpu size={11} /> },
  { key: 'robots',     label: 'Robots',     icon: <FiFileText size={11} /> },
  { key: 'portscan',   label: 'Ports',      icon: <FiWifi size={11} /> },
];

const USER_TABS = [
  { key: 'all',    label: 'All',     icon: <FiSearch size={11} /> },
  { key: 'breach', label: 'Breach',  icon: <FiAlertTriangle size={11} /> },
  { key: 'github', label: 'GitHub',  icon: <FiGithub size={11} /> },
];

// ═══════════════════════════════════════════════════════════════════════════
// App
// ═══════════════════════════════════════════════════════════════════════════
function App() {
  const [mode, setMode] = useState('domain');
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingModule, setLoadingModule] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [errors, setErrors] = useState({});
  const [scanned, setScanned] = useState(false);
  const [history, setHistory] = useState(loadHistory);
  const inputRef = useRef(null);

  const [results, setResults] = useState({
    whois: null, dns: null, geoip: null, ssl: null, subdomains: null,
    headers: null, breach: null, github: null, techstack: null,
    robots: null, portscan: null,
  });

  // ─── Keyboard shortcut: Ctrl+K ──────────────────────────────────────
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const resetResults = () => {
    setResults({ whois: null, dns: null, geoip: null, ssl: null, subdomains: null, headers: null, breach: null, github: null, techstack: null, robots: null, portscan: null });
    setErrors({});
    setActiveTab('all');
  };

  // ─── Domain Scan ────────────────────────────────────────────────────
  const runDomainScan = useCallback(async (t) => {
    resetResults();
    setLoading(true);
    setScanned(true);

    const modules = [
      { key: 'whois',      label: 'Running WHOIS lookup...',        fn: () => fetchWhois(t) },
      { key: 'dns',        label: 'Resolving DNS records...',       fn: () => fetchDNS(t) },
      { key: 'geoip',      label: 'Geolocating IP address...',      fn: () => fetchGeoIP(t) },
      { key: 'ssl',        label: 'Fetching SSL certificate...',    fn: () => fetchSSL(t) },
      { key: 'headers',    label: 'Checking security headers...',   fn: () => fetchHeaders(t) },
      { key: 'techstack',  label: 'Fingerprinting tech stack...',   fn: () => fetchTechStack(t) },
      { key: 'robots',     label: 'Parsing robots.txt...',          fn: () => fetchRobots(t) },
      { key: 'subdomains', label: 'Enumerating subdomains...',      fn: () => fetchSubdomains(t) },
      { key: 'portscan',   label: 'Scanning ports...',              fn: () => fetchPortScan(t) },
    ];

    for (const mod of modules) {
      setLoadingModule(mod.label);
      try {
        const data = await mod.fn();
        setResults(prev => ({ ...prev, [mod.key]: data }));
      } catch (err) {
        setErrors(prev => ({ ...prev, [mod.key]: err.message }));
      }
    }

    setLoading(false);
    setLoadingModule('');

    // Save to history
    const newHistory = [{ target: t, mode: 'domain', timestamp: Date.now() }, ...history.filter(h => h.target !== t)].slice(0, 15);
    setHistory(newHistory);
    saveHistory(newHistory);
  }, [history]);

  // ─── User Scan ──────────────────────────────────────────────────────
  const runUserScan = useCallback(async (t) => {
    resetResults();
    setLoading(true);
    setScanned(true);
    const isEmail = t.includes('@');

    if (isEmail) {
      setLoadingModule('Checking breach databases...');
      try {
        const data = await fetchBreach(t);
        setResults(prev => ({ ...prev, breach: data }));
      } catch (err) {
        setErrors(prev => ({ ...prev, breach: err.message }));
      }
    }

    const username = isEmail ? t.split('@')[0] : t;
    setLoadingModule('Fetching GitHub profile...');
    try {
      const data = await fetchGitHub(username);
      setResults(prev => ({ ...prev, github: data }));
    } catch (err) {
      setErrors(prev => ({ ...prev, github: err.message }));
    }

    setLoading(false);
    setLoadingModule('');

    const newHistory = [{ target: t, mode: 'user', timestamp: Date.now() }, ...history.filter(h => h.target !== t)].slice(0, 15);
    setHistory(newHistory);
    saveHistory(newHistory);
  }, [history]);

  const handleScan = (e) => {
    e.preventDefault();
    if (!target.trim()) return;
    if (mode === 'domain') runDomainScan(target.trim());
    else runUserScan(target.trim());
  };

  const handleHistorySelect = (item) => {
    setMode(item.mode);
    setTarget(item.target);
    if (item.mode === 'domain') runDomainScan(item.target);
    else runUserScan(item.target);
  };

  const hasResults = Object.values(results).some(v => v !== null);
  const tabs = mode === 'domain' ? DOMAIN_TABS : USER_TABS;

  // ─── Tab-filtered content check ─────────────────────────────────────
  const showSection = (key) => activeTab === 'all' || activeTab === key;

  // ─── Count completed modules ────────────────────────────────────────
  const completedCount = Object.values(results).filter(v => v !== null).length;
  const errorCount = Object.keys(errors).length;
  const totalModules = mode === 'domain' ? 9 : 2;

  return (
    <div className="h-full flex flex-col overflow-hidden relative">
      <MatrixBackground />

      {/* ═══ Header ═══ */}
      <header className="border-b border-[var(--border-glow)] px-6 py-2.5 flex items-center justify-between shrink-0 bg-[rgba(6,11,16,0.85)] backdrop-blur-md relative z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <FiTerminal className="text-[var(--text-green)] text-xl" />
            <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[var(--text-green)] rounded-full animate-pulse" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-widest text-gradient">OSINTOOL</h1>
            <p className="text-[8px] text-[var(--text-muted)] tracking-[0.25em] uppercase">Ethical Hacking Recon Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {scanned && (
            <div className="flex items-center gap-2 text-[10px] text-[var(--text-muted)]">
              <span className="text-[var(--text-green)]">{completedCount}</span>/{totalModules} modules
              {errorCount > 0 && <span className="text-[var(--text-red)]">· {errorCount} errors</span>}
            </div>
          )}
          <div className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)]">
            <FiActivity size={11} className={loading ? 'text-[var(--text-green)] animate-pulse' : ''} />
            <span>{loading ? 'SCANNING' : 'READY'}</span>
          </div>
          <div className={`w-1.5 h-1.5 rounded-full ${loading ? 'bg-[var(--text-orange)] animate-pulse' : 'bg-[var(--text-green)]'}`} />
        </div>
      </header>

      {/* ═══ Main ═══ */}
      <div className="flex-1 overflow-y-auto relative z-10">
        <div className="max-w-5xl mx-auto px-6 py-6">

          {/* ─── Hero Input Section ─── */}
          <div className={`transition-all duration-500 ${scanned ? 'mb-4' : 'mb-0 pt-[12vh]'}`}>
            {/* Title — only show when no results */}
            {!scanned && (
              <div className="text-center mb-8 animate-fade-in">
                <h2 className="text-3xl font-bold tracking-wider text-gradient animate-glow-text mb-2">
                  OSINT Recon
                </h2>
                <p className="text-xs text-[var(--text-muted-light)] max-w-md mx-auto leading-relaxed">
                  Enter a target to begin reconnaissance. Domain investigation, email breach checks, GitHub profiling — all in one place.
                </p>
              </div>
            )}

            {/* Mode toggle + Input */}
            <div className={`max-w-2xl mx-auto ${scanned ? '' : ''}`}>
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="mode-toggle">
                  <button className={mode === 'domain' ? 'active' : ''} onClick={() => { setMode('domain'); resetResults(); setTarget(''); setScanned(false); }}>
                    <FiTarget className="inline mr-1" size={10} /> Domain/IP
                  </button>
                  <button className={mode === 'user' ? 'active' : ''} onClick={() => { setMode('user'); resetResults(); setTarget(''); setScanned(false); }}>
                    <FiUser className="inline mr-1" size={10} /> User/Email
                  </button>
                </div>
                {!scanned && (
                  <span className="text-[9px] text-[var(--text-muted)] flex items-center gap-1 bg-[rgba(0,255,65,0.04)] px-2 py-1 rounded-md border border-[rgba(0,255,65,0.08)]">
                    <FiCommand size={9} /> K
                  </span>
                )}
              </div>

              <form onSubmit={handleScan} className="flex gap-3">
                <div className="flex-1 relative">
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
                  <input
                    ref={inputRef}
                    type="text"
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    placeholder={mode === 'domain' ? 'Enter domain or IP — e.g. example.com' : 'Enter username or email'}
                    className="hero-input"
                    disabled={loading}
                    autoFocus
                  />
                </div>
                <button type="submit" className="scan-btn" disabled={loading || !target.trim()}>
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-t-[var(--text-green)] border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin-slow" />
                      Scanning
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <FiZap size={14} /> Scan
                    </span>
                  )}
                </button>
              </form>

              {/* Scan History — below input */}
              {!scanned && (
                <ScanHistory
                  history={history}
                  onSelect={handleHistorySelect}
                  onClear={() => { setHistory([]); saveHistory([]); }}
                />
              )}
            </div>
          </div>

          {/* ─── Loading ─── */}
          {loading && <LoadingTerminal module={loadingModule} />}

          {/* ─── Tab Navigation ─── */}
          {scanned && (hasResults || Object.keys(errors).length > 0) && (
            <div className="mb-4 flex items-center gap-3 animate-fade-in">
              <div className="result-tabs flex-1">
                {tabs.map(tab => {
                  const hasData = results[tab.key];
                  const hasError = errors[tab.key];
                  const isLoading = loading && !hasData && !hasError && tab.key !== 'all';
                  return (
                    <button
                      key={tab.key}
                      className={`result-tab ${activeTab === tab.key ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.key)}
                    >
                      {tab.icon} {tab.label}
                      {tab.key !== 'all' && hasData && <span className="tab-badge">✓</span>}
                      {tab.key !== 'all' && hasError && <span className="tab-badge error">✕</span>}
                      {tab.key !== 'all' && isLoading && <span className="tab-badge loading">…</span>}
                    </button>
                  );
                })}
              </div>
              <ReportButton results={results} mode={mode} target={target} />
            </div>
          )}

          {/* ─── Results ─── */}
          {mode === 'domain' && (
            <div className="space-y-0">
              {showSection('whois') && results.whois && <WhoisResult data={results.whois} />}
              {showSection('whois') && errors.whois && <ErrorCard module="WHOIS" error={errors.whois} />}

              {showSection('dns') && results.dns && <DNSResult data={results.dns} />}
              {showSection('dns') && errors.dns && <ErrorCard module="DNS" error={errors.dns} />}

              {showSection('geoip') && results.geoip && <GeoMap data={results.geoip} />}
              {showSection('geoip') && errors.geoip && <ErrorCard module="GeoIP" error={errors.geoip} />}

              {showSection('ssl') && results.ssl && <SSLResult data={results.ssl} />}
              {showSection('ssl') && errors.ssl && <ErrorCard module="SSL" error={errors.ssl} />}

              {showSection('headers') && results.headers && <HeadersResult data={results.headers} />}
              {showSection('headers') && errors.headers && <ErrorCard module="Headers" error={errors.headers} />}

              {showSection('techstack') && results.techstack && <TechStackResult data={results.techstack} />}
              {showSection('techstack') && errors.techstack && <ErrorCard module="Tech Stack" error={errors.techstack} />}

              {showSection('robots') && results.robots && <RobotsResult data={results.robots} />}
              {showSection('robots') && errors.robots && <ErrorCard module="Robots" error={errors.robots} />}

              {showSection('subdomains') && results.subdomains && <SubdomainResult data={results.subdomains} />}
              {showSection('subdomains') && errors.subdomains && <ErrorCard module="Subdomains" error={errors.subdomains} />}

              {showSection('portscan') && results.portscan && <PortScanResult data={results.portscan} />}
              {showSection('portscan') && errors.portscan && <ErrorCard module="Port Scan" error={errors.portscan} />}
            </div>
          )}

          {mode === 'user' && (
            <div className="space-y-0">
              {target.includes('@') && showSection('breach') && (
                <>
                  <GravatarCard email={target} />
                  {results.breach && <BreachResult data={results.breach} />}
                  {errors.breach && <ErrorCard module="Breach" error={errors.breach} />}
                </>
              )}
              {showSection('github') && results.github && <GitHubProfile data={results.github} />}
              {showSection('github') && errors.github && <ErrorCard module="GitHub" error={errors.github} />}
            </div>
          )}

          {/* Bottom padding */}
          {scanned && <div className="h-8" />}
        </div>
      </div>

      {/* ═══ Footer ═══ */}
      <Footer />
    </div>
  );
}

function ErrorCard({ module, error }) {
  return (
    <div className="glass-card mb-4 border-[rgba(255,51,85,0.2)] animate-fade-in-up">
      <div className="px-5 py-3 flex items-center gap-2">
        <span className="text-[var(--text-red)] text-xs">✕</span>
        <span className="text-xs text-[var(--text-red)] font-semibold">{module}</span>
        <span className="text-[11px] text-[var(--text-muted-light)] ml-1">{error}</span>
      </div>
    </div>
  );
}

export default App;
