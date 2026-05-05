import ResultCard from './ResultCard';
import { FiShield } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function HeadersResult({ data }) {
  if (!data) return null;
  const { headers, score, total, server, powered_by, url, status_code } = data;

  const chartData = [
    { name: 'Present', value: score },
    { name: 'Missing', value: total - score },
  ];
  const COLORS = ['#00ff41', '#ff3355'];

  return (
    <ResultCard title="Security Headers" icon={<FiShield />} badge={`${score}/${total}`} status={score >= 7 ? 'success' : score >= 4 ? 'warning' : 'error'}>
      <div className="space-y-4">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" innerRadius={22} outerRadius={36} paddingAngle={3} dataKey="value">
                  {chartData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#0a1018', border: '1px solid rgba(0,255,65,0.2)', borderRadius: '8px', color: '#00ff41', fontFamily: 'JetBrains Mono', fontSize: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="text-[var(--text-white)]">URL: <span className="text-[var(--text-cyan)]">{url}</span></div>
            <div className="text-[var(--text-white)]">Status: <span className="text-[var(--text-green)]">{status_code}</span></div>
            <div className="text-[var(--text-white)]">Server: <span className="text-[var(--text-orange)]">{server}</span></div>
            {powered_by !== 'Not disclosed' && <div className="text-[var(--text-white)]">Powered By: <span className="text-[var(--text-orange)]">{powered_by}</span></div>}
          </div>
        </div>
        <div className="space-y-1.5">
          {headers.map((h, i) => (
            <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[rgba(0,255,65,0.015)] border border-[rgba(0,255,65,0.04)] text-xs">
              <span className="text-[var(--text-white)] font-mono text-[11px]">{h.header}</span>
              <div className="flex items-center gap-2">
                {h.present ? (
                  <>
                    <span className="badge badge-pass">✓</span>
                    <span className="text-[var(--text-muted)] max-w-[180px] truncate text-[9px]">{h.value}</span>
                  </>
                ) : (
                  <span className="badge badge-fail">✕</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ResultCard>
  );
}
