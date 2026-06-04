import { useRef, useEffect } from 'react';

export default function TerminalInput({
  value,
  onChange,
  onSubmit,
  placeholder = '',
  type = 'text',
  multiline = false,
  autoFocus = false,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (autoFocus && ref.current) {
      setTimeout(() => ref.current?.focus(), 100);
    }
  }, [autoFocus]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !multiline) {
      e.preventDefault();
      onSubmit?.();
    }
    if (e.key === 'Enter' && e.ctrlKey && multiline) {
      e.preventDefault();
      onSubmit?.();
    }
  };

  const baseClass = `
    w-full bg-transparent border-none outline-none
    font-mono text-sm text-white caret-cyan-accent
    placeholder:text-[#475569] resize-none
  `;

  return multiline ? (
    <textarea
      ref={ref}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      rows={4}
      className={baseClass}
      autoFocus={autoFocus}
    />
  ) : (
    <input
      ref={ref}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder={placeholder}
      className={baseClass}
      autoFocus={autoFocus}
    />
  );
}