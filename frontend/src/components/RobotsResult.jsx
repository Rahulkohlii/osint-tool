import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiFileText, FiAlertTriangle, FiMap, FiSlash } from 'react-icons/fi';

export default function RobotsResult({ data }) {
  if (!data) return null;

  const hasContent = data.robots_txt || data.disallowed.length > 0;

  return (
    <ResultCard
      title="Robots.txt & Sitemap"
      icon={<FiFileText />}
      badge={data.disallowed.length > 0 ? `${data.disallowed.length} disallowed` : 'No robots.txt'}
      status={data.interesting_paths.length > 0 ? 'warning' : hasContent ? 'success' : 'info'}
    >
      <div className="space-y-4">
        {/* Interesting paths — highlighted */}
        {data.interesting_paths.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FiAlertTriangle className="text-[var(--text-orange)]" size={12} />
              <span className="text-[10px] text-[var(--text-orange)] uppercase tracking-widest font-semibold">
                Interesting Paths ({data.interesting_paths.length})
              </span>
            </div>
            <div className="space-y-1">
              {data.interesting_paths.map((path, i) => (
                <div key={i} className="py-1.5 px-3 rounded bg-[rgba(255,140,66,0.05)] border border-[rgba(255,140,66,0.12)] text-xs">
                  <CopyWrap text={path} label={path}>
                    <span className="text-[var(--text-orange)] font-mono">{path}</span>
                  </CopyWrap>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Disallowed paths */}
        {data.disallowed.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FiSlash className="text-[var(--text-red)]" size={12} />
              <span className="text-[10px] text-[var(--text-cyan)] uppercase tracking-widest">
                Disallowed ({data.disallowed.length})
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1">
              {data.disallowed.map((path, i) => (
                <div key={i} className="py-1 px-2.5 text-[11px] text-[var(--text-white)] font-mono">
                  <CopyWrap text={path}>{path}</CopyWrap>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sitemaps */}
        {data.sitemaps.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FiMap className="text-[var(--text-cyan)]" size={12} />
              <span className="text-[10px] text-[var(--text-cyan)] uppercase tracking-widest">
                Sitemaps ({data.sitemaps.length})
              </span>
            </div>
            <div className="space-y-1">
              {data.sitemaps.map((url, i) => (
                <div key={i} className="text-[11px]">
                  <CopyWrap text={url} label="Sitemap URL">
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-[var(--text-cyan)] hover:underline break-all">
                      {url}
                    </a>
                  </CopyWrap>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Crawl delay */}
        {data.crawl_delay && (
          <div className="text-xs text-[var(--text-muted-light)]">
            Crawl-Delay: <span className="text-[var(--text-white)]">{data.crawl_delay}s</span>
          </div>
        )}

        {!hasContent && (
          <div className="text-center py-4 text-[var(--text-muted)] text-xs">
            No robots.txt found for this domain
          </div>
        )}
      </div>
    </ResultCard>
  );
}
