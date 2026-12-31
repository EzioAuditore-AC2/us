import {useEffect, useRef, useState} from 'react';
import {useReducedMotion} from 'framer-motion';

interface TypewriterTextProps {
  text: string;
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
  onComplete?: () => void;
}

export function TypewriterText({
  text,
  speedMs = 34,
  startDelayMs = 250,
  className = '',
  onComplete,
}: TypewriterTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayedLength, setDisplayedLength] = useState(
    prefersReducedMotion ? text.length : 0,
  );
  const [done, setDone] = useState(Boolean(prefersReducedMotion));
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (prefersReducedMotion || text.length === 0) {
      setDisplayedLength(text.length);
      setDone(true);
      onCompleteRef.current?.();
      return;
    }

    setDisplayedLength(0);
    setDone(false);

    let currentIndex = 0;
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        currentIndex += 1;
        if (currentIndex >= text.length) {
          if (intervalId !== undefined) window.clearInterval(intervalId);
          setDisplayedLength(text.length);
          setDone(true);
          onCompleteRef.current?.();
        } else {
          setDisplayedLength(currentIndex);
        }
      }, speedMs);
    }, startDelayMs);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [text, speedMs, startDelayMs, prefersReducedMotion]);

  return (
    <span className={className}>
      {text.slice(0, displayedLength)}
      {!done && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1em] w-[1.5px] translate-y-[0.12em] bg-[#6E1E2B]/75 animate-pulse"
        />
      )}
    </span>
  );
}
