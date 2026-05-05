import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiGrid } from 'react-icons/fi';

export default function SubdomainResult({ data }) {
  if (!data) return null;
  const { domain, total_checked, found } = data;

  return (
    <ResultCard title="Subdomain Enumeration" icon={<FiGrid />} badge={`${found.length}/${total_checked}`} status={found.length > 0 ? 'success' : 'warning'}>
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-[var(--text-muted)]">Discovery Rate</span>
            <span className="text-[var(--text-green)]">{((found.length / total_checked) * 100).toFixed(1)}%</span>
          </div>
          <div className="progress-bar"><div className="progress-bar-fill" style={{ width: `${Math.max((found.length / total_checked) * 100, 1)}%` }} /></div>
        </div>
        {found.length > 0 ? (
          <div className="space-y-1.5 stagger-children">
            {found.map((sub, i) => (
              <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[rgba(0,255,65,0.02)] border border-[rgba(0,255,65,0.06)] text-xs animate-fade-in-up">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-green)] shrink-0" />
                  <CopyWrap text={sub.subdomain} label={sub.subdomain}>
                    <span className="text-[var(--text-white)] font-mono">{sub.subdomain}</span>
                  </CopyWrap>
                </div>
                <div className="flex items-center gap-1.5">
                  {sub.ips.map((ip, j) => (
                    <CopyWrap key={j} text={ip} label="IP"><span className="badge badge-info">{ip}</span></CopyWrap>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-3 text-[var(--text-muted)] text-xs">No subdomains found</div>
        )}
      </div>
    </ResultCard>
  );
}
