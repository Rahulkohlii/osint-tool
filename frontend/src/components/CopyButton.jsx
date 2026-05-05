import { FiCopy, FiCheck } from 'react-icons/fi';
import { useState } from 'react';
import { useToast } from './ToastNotification';

export default function CopyButton({ text, label }) {
  const [copied, setCopied] = useState(false);
  const addToast = useToast();

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      addToast(`Copied: ${label || text.slice(0, 30)}`, 'copy');
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      addToast(`Copied: ${label || text.slice(0, 30)}`, 'copy');
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <button onClick={handleCopy} className="copy-btn" title={`Copy ${label || ''}`}>
      {copied ? <FiCheck size={12} className="text-[var(--text-green)]" /> : <FiCopy size={12} />}
    </button>
  );
}

export function CopyWrap({ text, children, label }) {
  return (
    <span className="copy-wrap">
      {children}
      <CopyButton text={text} label={label} />
    </span>
  );
}
