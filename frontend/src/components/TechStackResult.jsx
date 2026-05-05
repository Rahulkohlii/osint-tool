import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiCpu, FiServer, FiCode, FiGlobe } from 'react-icons/fi';

const CATEGORY_ICONS = {
  'Server/Framework': <FiServer size={12} />,
  'Frontend/CMS': <FiCode size={12} />,
  'Backend': <FiCpu size={12} />,
};

const CATEGORY_COLORS = {
  'Server/Framework': 'badge-info',
  'Frontend/CMS': 'badge-purple',
  'Backend': 'badge-warn',
};

export default function TechStackResult({ data }) {
  if (!data) return null;
  const { technologies } = data;

  return (
    <ResultCard
      title="Tech Stack"
      icon={<FiCpu />}
      badge={`${technologies.length} detected`}
      status={technologies.length > 0 ? 'success' : 'warning'}
    >
      {technologies.length > 0 ? (
        <div className="space-y-2 stagger-children">
          {technologies.map((tech, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2.5 px-3.5 rounded-lg bg-[rgba(0,255,65,0.02)] border border-[rgba(0,255,65,0.06)] animate-fade-in-up"
            >
              <div className="flex items-center gap-3">
                <span className="text-[var(--text-cyan)]">
                  {CATEGORY_ICONS[tech.category] || <FiGlobe size={12} />}
                </span>
                <div>
                  <CopyWrap text={tech.name} label={tech.name}>
                    <span className="text-[var(--text-white)] text-xs font-medium">{tech.name}</span>
                  </CopyWrap>
                  {tech.detail && (
                    <div className="text-[10px] text-[var(--text-muted-light)] mt-0.5">{tech.detail}</div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${CATEGORY_COLORS[tech.category] || 'badge-info'}`}>{tech.category}</span>
                <span className="text-[9px] text-[var(--text-muted)]">{tech.source}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4 text-[var(--text-muted)] text-xs">
          No technologies detected from fingerprinting
        </div>
      )}
    </ResultCard>
  );
}
