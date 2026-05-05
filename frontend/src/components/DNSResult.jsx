import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiDatabase } from 'react-icons/fi';

const RECORD_COLORS = {
  A: 'text-[var(--text-green)]',
  AAAA: 'text-[var(--text-cyan)]',
  MX: 'text-[var(--text-orange)]',
  TXT: 'text-[var(--text-yellow)]',
  NS: 'text-[var(--text-purple)]',
  CNAME: 'text-pink-400',
  SOA: 'text-blue-400',
};

export default function DNSResult({ data }) {
  if (!data) return null;
  const totalRecords = Object.values(data).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <ResultCard title="DNS Records" icon={<FiDatabase />} badge={`${totalRecords} records`} status="success">
      <div className="space-y-4 stagger-children">
        {Object.entries(data).map(([type, records]) =>
          records.length > 0 && (
            <div key={type} className="animate-fade-in-up">
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`font-bold text-xs tracking-wider ${RECORD_COLORS[type] || 'text-[var(--text-green)]'}`}>{type}</span>
                <span className="text-[var(--text-muted)] text-[10px]">({records.length})</span>
              </div>
              <div className="space-y-1 pl-3 border-l border-[var(--border-glow)]">
                {records.map((record, i) => (
                  <div key={i} className="text-xs text-[var(--text-white)] font-mono py-0.5">
                    {type === 'MX' ? (
                      <CopyWrap text={record.value} label={`MX ${record.value}`}>
                        <span className="text-[var(--text-cyan)]">[{record.priority}]</span> {record.value}
                      </CopyWrap>
                    ) : type === 'SOA' ? (
                      <div className="space-y-0.5 text-[11px]">
                        <div>Primary: <CopyWrap text={record.mname}><span className="text-[var(--text-cyan)]">{record.mname}</span></CopyWrap></div>
                        <div>Admin: <span className="text-[var(--text-cyan)]">{record.rname}</span></div>
                        <div>Serial: <span className="text-[var(--text-cyan)]">{record.serial}</span></div>
                      </div>
                    ) : (
                      <CopyWrap text={record.value} label={`${type} record`}>{record.value}</CopyWrap>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </ResultCard>
  );
}
