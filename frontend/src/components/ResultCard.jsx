import { useState } from 'react';
import { FiChevronDown, FiChevronRight } from 'react-icons/fi';

export default function ResultCard({ title, icon, children, defaultOpen = true, badge, status }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const statusDot = {
    success: 'bg-[var(--text-green)]',
    error: 'bg-[var(--text-red)]',
    warning: 'bg-[var(--text-orange)]',
    info: 'bg-[var(--text-cyan)]',
  };

  return (
    <div className="glass-card animate-fade-in-up mb-4 overflow-hidden">
      <div className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex items-center gap-3">
          {status && <span className={`w-1.5 h-1.5 rounded-full ${statusDot[status] || ''} shrink-0`} />}
          {icon && <span className="text-[var(--text-cyan)] text-base">{icon}</span>}
          <h3 className="text-xs font-semibold tracking-widest uppercase text-[var(--text-green)]">
            {title}
          </h3>
          {badge && <span className="badge badge-info">{badge}</span>}
        </div>
        <span className="text-[var(--text-muted)] transition-transform duration-300" style={{ transform: isOpen ? 'rotate(0)' : 'rotate(-90deg)' }}>
          <FiChevronDown size={14} />
        </span>
      </div>
      <div className={`collapsible-content ${isOpen ? 'open' : ''}`}>
        <div className="px-5 pb-5">
          {children}
        </div>
      </div>
    </div>
  );
}
