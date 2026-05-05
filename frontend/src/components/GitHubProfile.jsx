import ResultCard from './ResultCard';
import { CopyWrap } from './CopyButton';
import { FiGithub, FiStar, FiGitBranch, FiMapPin, FiLink, FiCalendar, FiUsers } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';

export default function GitHubProfile({ data }) {
  if (!data) return null;

  const repoData = (data.repos || []).filter(r => r.stargazers_count > 0).sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6).map(r => ({ name: r.name.length > 10 ? r.name.slice(0, 10) + '…' : r.name, stars: r.stargazers_count }));

  const langColors = { JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5', Java: '#b07219', Go: '#00ADD8', Rust: '#dea584', Ruby: '#701516', PHP: '#4F5D95', Shell: '#89e051', HTML: '#e34c26', CSS: '#563d7c', 'C++': '#f34b7d', C: '#555' };

  return (
    <ResultCard title="GitHub Profile" icon={<FiGithub />} status="success">
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          {data.avatar_url && (
            <img src={data.avatar_url} alt={data.login} className="w-14 h-14 rounded-full border-2 border-[var(--text-green)] shadow-[0_0_15px_rgba(0,255,65,0.2)]" />
          )}
          <div>
            <div className="text-base font-bold text-[var(--text-green)]">{data.name || data.login}</div>
            <a href={data.html_url} target="_blank" rel="noopener noreferrer" className="text-[11px] text-[var(--text-cyan)] hover:underline">@{data.login}</a>
            {data.bio && <div className="text-[11px] text-[var(--text-white)] opacity-70 mt-0.5 max-w-sm">{data.bio}</div>}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: <FiGitBranch />, label: 'Repos', value: data.public_repos },
            { icon: <FiUsers />, label: 'Followers', value: data.followers },
            { icon: <FiUsers />, label: 'Following', value: data.following },
            { icon: <FiStar />, label: 'Gists', value: data.public_gists },
          ].map(({ icon, label, value }) => (
            <div key={label} className="text-center p-2 rounded-lg bg-[rgba(0,255,65,0.03)] border border-[rgba(0,255,65,0.08)]">
              <div className="text-[var(--text-cyan)] flex justify-center mb-1">{icon}</div>
              <div className="text-sm font-bold text-[var(--text-green)]">{value}</div>
              <div className="text-[8px] text-[var(--text-muted)] uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-1 text-[11px]">
          {data.location && <div className="flex items-center gap-2 text-[var(--text-white)]"><FiMapPin className="text-[var(--text-cyan)]" size={11} /> {data.location}</div>}
          {data.blog && <div className="flex items-center gap-2 text-[var(--text-white)]"><FiLink className="text-[var(--text-cyan)]" size={11} /> <a href={data.blog.startsWith('http') ? data.blog : `https://${data.blog}`} target="_blank" rel="noopener noreferrer" className="text-[var(--text-cyan)] hover:underline">{data.blog}</a></div>}
          {data.created_at && <div className="flex items-center gap-2 text-[var(--text-white)]"><FiCalendar className="text-[var(--text-cyan)]" size={11} /> Joined {new Date(data.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</div>}
        </div>

        {repoData.length > 0 && (
          <div>
            <div className="text-[10px] text-[var(--text-cyan)] mb-2 uppercase tracking-widest">Top by Stars</div>
            <div className="h-28">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={repoData}>
                  <XAxis dataKey="name" tick={{ fill: '#2d4a3e', fontSize: 8 }} axisLine={{ stroke: 'rgba(0,255,65,0.1)' }} tickLine={false} />
                  <YAxis tick={{ fill: '#2d4a3e', fontSize: 8 }} axisLine={{ stroke: 'rgba(0,255,65,0.1)' }} tickLine={false} />
                  <Tooltip contentStyle={{ background: '#0a1018', border: '1px solid rgba(0,255,65,0.2)', borderRadius: '8px', color: '#00ff41', fontFamily: 'JetBrains Mono', fontSize: '10px' }} />
                  <Bar dataKey="stars" radius={[4, 4, 0, 0]}>
                    {repoData.map((_, i) => <Cell key={i} fill={i % 2 === 0 ? '#00ff41' : '#0abdc6'} fillOpacity={0.6} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div>
          <div className="text-[10px] text-[var(--text-cyan)] mb-2 uppercase tracking-widest">Recent Repos</div>
          <div className="space-y-1.5 stagger-children">
            {(data.repos || []).slice(0, 5).map((repo, i) => (
              <a key={i} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between py-2 px-3 rounded-lg bg-[rgba(0,255,65,0.02)] border border-[rgba(0,255,65,0.06)] text-xs hover:border-[var(--border-glow-bright)] transition-colors animate-fade-in-up">
                <div className="flex-1 min-w-0">
                  <div className="text-[var(--text-green)] font-semibold truncate">{repo.name}</div>
                  {repo.description && <div className="text-[var(--text-muted)] truncate text-[10px] mt-0.5">{repo.description}</div>}
                </div>
                <div className="flex items-center gap-3 ml-3 shrink-0">
                  {repo.language && (
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: langColors[repo.language] || '#888' }} />
                      <span className="text-[var(--text-muted)] text-[9px]">{repo.language}</span>
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-[var(--text-yellow)] text-[10px]"><FiStar size={9} /> {repo.stargazers_count}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </ResultCard>
  );
}
