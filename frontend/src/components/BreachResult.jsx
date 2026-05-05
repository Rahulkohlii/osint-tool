import ResultCard from './ResultCard';
import { FiAlertTriangle } from 'react-icons/fi';

export default function BreachResult({ data }) {
  if (!data) return null;
  const { email, hash_exposed_count, breaches, breach_count } = data;

  return (
    <ResultCard title="Breach Check" icon={<FiAlertTriangle />} badge={breach_count > 0 ? `${breach_count} breaches` : 'Clean'} status={breach_count > 0 ? 'error' : 'success'}>
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-3 rounded-lg bg-[rgba(0,255,65,0.02)] border border-[var(--border-glow)]">
          <div className={`text-3xl font-bold ${breach_count > 0 ? 'text-[var(--text-red)]' : 'text-[var(--text-green)]'}`}>{breach_count}</div>
          <div>
            <div className="text-xs text-[var(--text-white)]">
              {breach_count > 0 ? 'Breaches found for this email' : 'No breaches found — looking clean!'}
            </div>
            <div className="text-[10px] text-[var(--text-muted)] mt-0.5">Email: {email}</div>
            {hash_exposed_count > 0 && (
              <div className="text-[10px] text-[var(--text-orange)] mt-0.5">⚠ Hash seen {hash_exposed_count.toLocaleString()} times</div>
            )}
          </div>
        </div>
        {breaches.length > 0 && (
          <div className="space-y-2 stagger-children">
            {breaches.map((b, i) => (
              <div key={i} className="p-3 rounded-lg bg-[rgba(255,51,85,0.03)] border border-[rgba(255,51,85,0.1)] text-xs space-y-1 animate-fade-in-up">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-red)] font-semibold">{b.Name || 'Unknown'}</span>
                  <span className="text-[var(--text-muted)]">{b.BreachDate}</span>
                </div>
                {b.DataClasses && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {b.DataClasses.map((dc, j) => <span key={j} className="badge badge-warn">{dc}</span>)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {breaches.length === 0 && hash_exposed_count === 0 && (
          <div className="text-center py-2 text-[var(--text-green)] text-xs">✓ No exposures detected</div>
        )}
      </div>
    </ResultCard>
  );
}
