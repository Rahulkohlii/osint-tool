import { FiClock, FiTarget, FiUser, FiTrash2 } from 'react-icons/fi';

export default function ScanHistory({ history, onSelect, onClear }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="mt-3 animate-fade-in">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-widest flex items-center gap-1.5">
          <FiClock size={10} /> Recent Scans
        </span>
        <button
          onClick={onClear}
          className="text-[var(--text-muted)] hover:text-[var(--text-red)] transition-colors"
          title="Clear history"
        >
          <FiTrash2 size={11} />
        </button>
      </div>
      <div className="space-y-1">
        {history.slice(0, 8).map((item, i) => (
          <div
            key={i}
            className="history-item"
            onClick={() => onSelect(item)}
          >
            <div className="flex items-center gap-2">
              {item.mode === 'domain' ? <FiTarget size={10} /> : <FiUser size={10} />}
              <span className="truncate max-w-[180px]">{item.target}</span>
            </div>
            <span className="text-[9px] text-[var(--text-muted)] shrink-0">
              {formatTime(item.timestamp)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatTime(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const now = new Date();
  const diff = now - d;
  if (diff < 60000) return 'just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return d.toLocaleDateString();
}
