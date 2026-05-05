import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiLock } from 'react-icons/fi';

export default function SSLResult({ data }) {
  if (!data) return null;
  const subject = data.subject || {};
  const issuer = data.issuer || {};
  const sans = data.subject_alt_names || [];

  return (
    <ResultCard title="SSL Certificate" icon={<FiLock />} status="success">
      <div className="space-y-4">
        <div>
          <div className="text-[10px] text-[var(--text-cyan)] mb-1.5 uppercase tracking-widest">Subject</div>
          <table className="data-table">
            <tbody>
              {Object.entries(subject).map(([k, v]) => (
                <tr key={k}>
                  <td className="!text-[var(--text-cyan)] !w-40 text-[11px]">{k}</td>
                  <td><CopyWrap text={v} label={k}>{v}</CopyWrap></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <div className="text-[10px] text-[var(--text-cyan)] mb-1.5 uppercase tracking-widest">Issuer</div>
          <table className="data-table">
            <tbody>
              {Object.entries(issuer).map(([k, v]) => (
                <tr key={k}><td className="!text-[var(--text-cyan)] !w-40 text-[11px]">{k}</td><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <div className="text-[10px] text-[var(--text-cyan)] mb-1.5 uppercase tracking-widest">Validity</div>
          <table className="data-table">
            <tbody>
              <tr><td className="!text-[var(--text-cyan)] !w-40 text-[11px]">Not Before</td><td>{data.not_before}</td></tr>
              <tr><td className="!text-[var(--text-cyan)] !w-40 text-[11px]">Not After</td><td>{data.not_after}</td></tr>
              <tr><td className="!text-[var(--text-cyan)] !w-40 text-[11px]">Serial</td><td className="font-mono text-[10px]"><CopyWrap text={data.serial_number || ''} label="Serial">{data.serial_number}</CopyWrap></td></tr>
            </tbody>
          </table>
        </div>
        {sans.length > 0 && (
          <div>
            <div className="text-[10px] text-[var(--text-cyan)] mb-2 uppercase tracking-widest">SANs ({sans.length})</div>
            <div className="flex flex-wrap gap-1.5">
              {sans.map((san, i) => (
                <CopyWrap key={i} text={san} label="SAN">
                  <span className="badge badge-info">{san}</span>
                </CopyWrap>
              ))}
            </div>
          </div>
        )}
      </div>
    </ResultCard>
  );
}
