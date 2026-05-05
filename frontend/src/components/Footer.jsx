import { FiGithub, FiLinkedin, FiTerminal, FiHeart } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-glow)] py-3 px-6 bg-[rgba(6,11,16,0.8)] backdrop-blur-sm shrink-0 relative z-10">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-[10px] text-[var(--text-muted)]">
          <FiTerminal className="text-[var(--text-green)]" size={11} />
          <span>OSINTool v2.0</span>
          <span className="mx-0.5">·</span>
          <span>Built with</span>
          <FiHeart className="text-[var(--text-red)]" size={9} />
          <span>by <span className="text-[var(--text-cyan)]">Rahul Kohli</span></span>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Rahulkohlii" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)] hover:text-[var(--text-green)] transition-colors">
            <FiGithub size={12} /><span>GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/rahul-kohli-5886b3381/" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)] hover:text-[var(--text-cyan)] transition-colors">
            <FiLinkedin size={12} /><span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
