import { useState, useEffect, useRef } from 'react';

export default function TypewriterText({ text, speed = 20, className = '', onComplete }) {
  const [displayed, setDisplayed] = useState('');
  const indexRef = useRef(0);
  const textRef = useRef(text);

  useEffect(() => {
    // Reset when text changes
    if (text !== textRef.current) {
      textRef.current = text;
      indexRef.current = 0;
      setDisplayed('');
    }

    if (indexRef.current < text.length) {
      const timer = setTimeout(() => {
        indexRef.current += 1;
        setDisplayed(text.slice(0, indexRef.current));
        if (indexRef.current >= text.length && onComplete) {
          onComplete();
        }
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [text, displayed, speed, onComplete]);

  return (
    <span className={className}>
      {displayed}
      {displayed.length < text.length && (
        <span className="inline-block w-1.5 h-3.5 ml-0.5 bg-[var(--text-green)] animate-pulse" style={{ verticalAlign: 'text-bottom' }} />
      )}
    </span>
  );
}
