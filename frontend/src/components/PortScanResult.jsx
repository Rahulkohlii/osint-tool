import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiWifi } from 'react-icons/fi';

export default function PortScanResult({ data }) {
  if (!data) return null;

  const { ports, open_count, total_scanned, ip, target } = data;
  const openPorts = ports.filter(p => p.open);
  const closedPorts = ports.filter(p => !p.open);

  return (
    <ResultCard
      title="Port Scan"
      icon={<FiWifi />}
      badge={`${open_count}/${total_scanned} open`}
      status={open_count > 0 ? 'success' : 'warning'}
    >
      <div className="space-y-4">
        {/* Target info */}
        <div className="text-xs text-[var(--text-muted-light)]">
          Target: <CopyWrap text={ip} label="IP"><span className="text-[var(--text-cyan)]">{ip}</span></CopyWrap>
          {target !== ip && <span className="ml-2">({target})</span>}
        </div>

        {/* Open ports — prominent */}
        {openPorts.length > 0 && (
          <div>
            <div className="text-[10px] text-[var(--text-green)] uppercase tracking-widest mb-2 font-semibold">
              Open Ports ({openPorts.length})
            </div>
            <div className="grid grid-cols-2 gap-2">
              {openPorts.map((p) => (
                <div
                  key={p.port}
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-[rgba(0,255,65,0.04)] border border-[rgba(0,255,65,0.12)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-green)] animate-pulse shrink-0" />
                    <CopyWrap text={String(p.port)} label={`Port ${p.port}`}>
                      <span className="text-[var(--text-green)] font-bold text-xs">{p.port}</span>
                    </CopyWrap>
                  </div>
                  <span className="text-[10px] text-[var(--text-white)]">{p.service}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Closed ports — compact */}
        {closedPorts.length > 0 && (
          <div>
            <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-2">
              Closed ({closedPorts.length})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {closedPorts.map((p) => (
                <span
                  key={p.port}
                  className="text-[10px] text-[var(--text-muted)] py-0.5 px-2 rounded bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.03)]"
                  title={p.service}
                >
                  {p.port}
                </span>
              ))}
            </div>
          </div>
        )}

        {open_count === 0 && (
          <div className="text-center py-2 text-[var(--text-muted)] text-xs">
            All scanned ports appear closed or filtered
          </div>
        )}
      </div>
    </ResultCard>
  );
}
