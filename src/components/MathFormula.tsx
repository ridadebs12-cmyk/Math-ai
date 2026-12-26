import { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

/**
 * Safely renders LaTeX formulas into a DOM element using KaTeX with trust disabled.
 */
export function MathFormula({ latex, displayMode = false, className = '' }: MathFormulaProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const cleaned = latex.replace(/^\$+|\$+$/g, '').trim();
    if (!cleaned) {
      el.textContent = '';
      return;
    }
    try {
      katex.render(cleaned, el, {
        displayMode,
        throwOnError: false,
        trust: false,
        strict: 'ignore',
      });
    } catch {
      el.textContent = cleaned;
    }
  }, [latex, displayMode]);

  return (
    <span
      ref={containerRef}
      className={`katex-ltr inline-block ${displayMode ? 'w-full text-center' : 'align-middle'} ${className}`}
    />
  );
}

interface InlineMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing inline $...$ LaTeX segments safely as React nodes + KaTeX spans.
 */
export function InlineMathText({ text, className = '' }: InlineMathTextProps) {
  if (!text) return null;
  const parts = text.split(/(\$[^$\n]+\$)/g);

  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return (
            <MathFormula
              key={index}
              latex={part.slice(1, -1)}
              displayMode={false}
              className="mx-0.5 text-[0.96em]"
            />
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}
