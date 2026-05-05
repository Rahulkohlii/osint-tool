import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiGlobe } from 'react-icons/fi';

export default function WhoisResult({ data }) {
  if (!data) return null;

  const fields = [
    { label: 'Domain', value: data.domain_name, copy: true },
    { label: 'Registrar', value: data.registrar },
    { label: 'WHOIS Server', value: data.whois_server },
    { label: 'Created', value: formatDate(data.creation_date) },
    { label: 'Expires', value: formatDate(data.expiration_date) },
    { label: 'Updated', value: formatDate(data.updated_date) },
    { label: 'Organization', value: data.org },
    { label: 'Name', value: data.name },
    { label: 'Country', value: data.country },
    { label: 'State', value: data.state },
    { label: 'City', value: data.city },
    { label: 'Emails', value: Array.isArray(data.emails) ? data.emails.join(', ') : data.emails, copy: true },
    { label: 'Name Servers', value: Array.isArray(data.name_servers) ? data.name_servers.join(', ') : data.name_servers, copy: true },
  ].filter(f => f.value);

  return (
    <ResultCard title="WHOIS Lookup" icon={<FiGlobe />} status="success">
      <table className="data-table">
        <tbody>
          {fields.map(({ label, value, copy }) => (
            <tr key={label}>
              <td className="!text-[var(--text-cyan)] !w-32 whitespace-nowrap text-[11px]">{label}</td>
              <td>
                {copy ? (
                  <CopyWrap text={String(value)} label={label}>
                    <span>{String(value)}</span>
                  </CopyWrap>
                ) : (
                  String(value)
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ResultCard>
  );
}

function formatDate(val) {
  if (!val) return null;
  if (Array.isArray(val)) val = val[0];
  try {
    return new Date(val).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return String(val);
  }
}
