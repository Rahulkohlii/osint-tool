import ResultCard from './ResultCard';
import { FiUser } from 'react-icons/fi';
import md5 from 'md5';

export default function GravatarCard({ email }) {
  if (!email) return null;

  const hash = md5(email.trim().toLowerCase());
  const gravatarUrl = `https://www.gravatar.com/avatar/${hash}?s=200&d=retro`;

  return (
    <ResultCard title="Gravatar" icon={<FiUser />} status="info">
      <div className="flex items-center gap-4">
        <img 
          src={gravatarUrl}
          alt="Gravatar"
          className="w-20 h-20 rounded-lg border-2 border-[var(--text-cyan)] shadow-[0_0_15px_rgba(10,189,198,0.3)]"
          onError={(e) => {
            e.target.src = `https://www.gravatar.com/avatar/${hash}?s=200&d=identicon`;
          }}
        />
        <div className="space-y-1">
          <div className="text-xs text-[var(--text-cyan)]">Email Hash (MD5)</div>
          <div className="text-[10px] text-[var(--text-muted)] font-mono break-all">{hash}</div>
          <div className="text-xs text-[var(--text-white)] mt-2">{email}</div>
        </div>
      </div>
    </ResultCard>
  );
}
