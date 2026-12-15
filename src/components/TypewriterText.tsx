import { useEffect, useRef, useState } from 'react';

type TypewriterVariant = 'hero' | 'heading' | 'subheading' | 'body' | 'nav' | 'label';

interface TypewriterTextProps {
  text: string;
  className?: string;
  variant?: TypewriterVariant;
  delay?: number;
  immediate?: boolean;
  showCursorWhileTyping?: boolean;
  as?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'div';
}

const VARIANT_CONFIG: Record<
  TypewriterVariant,
  { msPerChar: number; maxDurationMs: number; defaultDelay: number }
> = {
  hero: { msPerChar: 20, maxDurationMs: 1100, defaultDelay: 40 },
  heading: { msPerChar: 18, maxDurationMs: 950, defaultDelay: 0 },
  subheading: { msPerChar: 16, maxDurationMs: 850, defaultDelay: 90 },
  body: { msPerChar: 11, maxDurationMs: 1150, defaultDelay: 160 },
  nav: { msPerChar: 18, maxDurationMs: 420, defaultDelay: 30 },
  label: { msPerChar: 16, maxDurationMs: 550, defaultDelay: 0 },
};

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function TypewriterText({
  text,
  className = '',
  variant = 'body',
  delay,
  immediate = false,
  showCursorWhileTyping = true,
  as: Component = 'span',
}: TypewriterTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [reducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [hasStarted, setHasStarted] = useState<boolean>(() => immediate || prefersReducedMotion());
  const [charCount, setCharCount] = useState<number>(() =>
    prefersReducedMotion() ? text.length : 0
  );
  const hasTriggeredRef = useRef<boolean>(immediate || reducedMotion);
  const hasCompletedRef = useRef<boolean>(reducedMotion);

  const config = VARIANT_CONFIG[variant];
  const effectiveDelay = delay ?? config.defaultDelay;

  useEffect(() => {
    if (reducedMotion || hasCompletedRef.current) {
      setCharCount(text.length);
      return;
    }

    if (immediate) {
      hasTriggeredRef.current = true;
      setHasStarted(true);
      return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      hasTriggeredRef.current = true;
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasTriggeredRef.current) {
            hasTriggeredRef.current = true;
            setHasStarted(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, reducedMotion, text.length]);

  useEffect(() => {
    if (!hasStarted || reducedMotion || hasCompletedRef.current) return;

    const totalChars = text.length;
    if (totalChars === 0) {
      hasCompletedRef.current = true;
      return;
    }

    const targetTotalDuration = Math.min(
      Math.max(totalChars * config.msPerChar, 220),
      config.maxDurationMs
    );

    let rafId = 0;
    let delayTimer: number | undefined;
    let startTime = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / targetTotalDuration, 1);
      const nextCount = Math.floor(progress * totalChars);

      setCharCount((prev) => (nextCount > prev ? nextCount : prev));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setCharCount(totalChars);
        hasCompletedRef.current = true;
      }
    };

    if (effectiveDelay > 0) {
      delayTimer = window.setTimeout(() => {
        rafId = window.requestAnimationFrame(tick);
      }, effectiveDelay);
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (delayTimer !== undefined) window.clearTimeout(delayTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hasStarted, text, config.msPerChar, config.maxDurationMs, effectiveDelay, reducedMotion]);

  const isTyping = hasStarted && charCount < text.length && !reducedMotion;
  const displayed = reducedMotion ? text : text.slice(0, charCount);

  return (
    <Component
      ref={containerRef as never}
      className={`inline-grid align-baseline ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 pointer-events-none select-none"
      >
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {displayed}
        {isTyping && showCursorWhileTyping ? (
          <span className="inline-block w-[2px] h-[0.88em] bg-[#D82D75] align-middle ml-0.5 opacity-85" />
        ) : null}
      </span>
    </Component>
  );
}
