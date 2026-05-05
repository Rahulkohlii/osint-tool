import { jsPDF } from 'jspdf';
import { FiDownload } from 'react-icons/fi';

export default function ReportButton({ results, mode, target }) {
  const generatePDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 20;

    const addTitle = (text) => {
      if (y > 260) { doc.addPage(); y = 20; }
      doc.setFontSize(14);
      doc.setTextColor(0, 200, 50);
      doc.text(text, 14, y);
      y += 8;
      doc.setDrawColor(0, 200, 50);
      doc.line(14, y, pageWidth - 14, y);
      y += 6;
    };

    const addField = (label, value) => {
      if (!value || value === 'null' || value === 'undefined') return;
      if (y > 275) { doc.addPage(); y = 20; }
      doc.setFontSize(9);
      doc.setTextColor(0, 180, 190);
      doc.text(`${label}:`, 14, y);
      doc.setTextColor(200, 200, 200);
      const val = String(value);
      const lines = doc.splitTextToSize(val, pageWidth - 70);
      doc.text(lines, 60, y);
      y += Math.max(lines.length * 5, 6);
    };

    const addSubheading = (text) => {
      if (y > 270) { doc.addPage(); y = 20; }
      doc.setFontSize(10);
      doc.setTextColor(0, 200, 50);
      doc.text(text, 14, y);
      y += 7;
    };

    // Header
    doc.setFillColor(6, 11, 16);
    doc.rect(0, 0, pageWidth, 45, 'F');
    doc.setFontSize(22);
    doc.setTextColor(0, 255, 65);
    doc.text('OSINTOOL', 14, 18);
    doc.setFontSize(10);
    doc.setTextColor(10, 189, 198);
    doc.text('OSINT Recon Report', 14, 26);
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Target: ${target}`, 14, 34);
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 40);
    doc.text(`Mode: ${mode === 'domain' ? 'Domain/IP Investigation' : 'Username/Email Investigation'}`, pageWidth / 2, 34);
    y = 55;

    if (mode === 'domain') {
      if (results.whois) {
        addTitle('WHOIS Information');
        const w = results.whois;
        addField('Domain', w.domain_name);
        addField('Registrar', w.registrar);
        addField('Created', w.creation_date);
        addField('Expires', w.expiration_date);
        addField('Organization', w.org);
        addField('Country', w.country);
        addField('Name Servers', Array.isArray(w.name_servers) ? w.name_servers.join(', ') : w.name_servers);
        y += 4;
      }
      if (results.dns) {
        addTitle('DNS Records');
        Object.entries(results.dns).forEach(([type, records]) => {
          if (records.length > 0) {
            addSubheading(`${type} Records (${records.length})`);
            records.forEach(r => {
              const val = type === 'MX' ? `[${r.priority}] ${r.value}` : r.value || JSON.stringify(r);
              addField('', val);
            });
          }
        });
        y += 4;
      }
      if (results.geoip) {
        addTitle('IP Geolocation');
        const g = results.geoip;
        addField('IP', g.query || g.resolved_ip);
        addField('Country', `${g.country} (${g.countryCode})`);
        addField('City', g.city);
        addField('ISP', g.isp);
        addField('Organization', g.org);
        addField('Coordinates', `${g.lat}, ${g.lon}`);
        y += 4;
      }
      if (results.ssl) {
        addTitle('SSL Certificate');
        const s = results.ssl;
        if (s.subject) Object.entries(s.subject).forEach(([k, v]) => addField(k, v));
        addField('Not Before', s.not_before);
        addField('Not After', s.not_after);
        if (s.subject_alt_names) addField('SANs', s.subject_alt_names.join(', '));
        y += 4;
      }
      if (results.techstack) {
        addTitle('Technology Stack');
        (results.techstack.technologies || []).forEach(t => addField(t.name, `${t.category} — ${t.source}`));
        y += 4;
      }
      if (results.robots) {
        addTitle('Robots.txt');
        addField('Disallowed', results.robots.disallowed.length);
        addField('Sitemaps', results.robots.sitemaps.join(', '));
        if (results.robots.interesting_paths.length > 0) {
          addSubheading('Interesting Paths');
          results.robots.interesting_paths.forEach(p => addField('', p));
        }
        y += 4;
      }
      if (results.subdomains) {
        addTitle('Subdomains');
        addField('Found', results.subdomains.found.length);
        results.subdomains.found.forEach(s => addField(s.subdomain, s.ips.join(', ')));
        y += 4;
      }
      if (results.headers) {
        addTitle('Security Headers');
        addField('Score', `${results.headers.score}/${results.headers.total}`);
        results.headers.headers.forEach(h => addField(h.header, h.present ? `✓ ${h.value}` : '✗ Missing'));
        y += 4;
      }
      if (results.portscan) {
        addTitle('Port Scan');
        addField('Open Ports', results.portscan.open_count);
        results.portscan.ports.filter(p => p.open).forEach(p => addField(`Port ${p.port}`, p.service));
      }
    } else {
      if (results.breach) {
        addTitle('Email Breach Check');
        addField('Email', results.breach.email);
        addField('Breaches', results.breach.breach_count);
        addField('Hash Exposures', results.breach.hash_exposed_count);
        y += 4;
      }
      if (results.github) {
        addTitle('GitHub Profile');
        const g = results.github;
        addField('Username', g.login);
        addField('Name', g.name);
        addField('Bio', g.bio);
        addField('Repos', g.public_repos);
        addField('Followers', g.followers);
        y += 4;
      }
    }

    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    const footerY = doc.internal.pageSize.getHeight() - 10;
    doc.text('Generated by OSINTool — github.com/Rahulkohlii', 14, footerY);

    doc.save(`osintool_${target.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.pdf`);
  };

  const hasResults = Object.keys(results).some(k => results[k] !== null);
  if (!hasResults) return null;

  return (
    <button
      onClick={generatePDF}
      className="shrink-0 flex items-center gap-1.5 py-2 px-3 rounded-lg bg-[rgba(0,255,65,0.06)] border border-[var(--border-glow)] text-[var(--text-green)] text-[10px] font-mono uppercase tracking-wider hover:bg-[rgba(0,255,65,0.12)] hover:border-[var(--border-glow-bright)] transition-all cursor-pointer"
      title="Generate PDF Report"
    >
      <FiDownload size={12} />
      <span className="hidden sm:inline">PDF Report</span>
    </button>
  );
}
