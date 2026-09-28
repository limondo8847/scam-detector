import React, { useState, useEffect, useRef } from 'react';

export default function CountUp({
  start = 0,
  end,
  duration = 1400,
  prefix = '',
  suffix = '',
  decimals = 0,
}) {
  const [count, setCount] = useState(start);
  const elementRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          startAnimation();
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [start, end, duration]);

  const startAnimation = () => {
    const startTime = performance.now();
    const startVal = Math.max(0, Number(start) || 0);
    const endVal = Math.max(startVal, Number(end) || 0);
    const diff = endVal - startVal;

    const updateCount = (now) => {
      const elapsed = Math.max(0, now - startTime);
      const progress = Math.min(elapsed / duration, 1);

      // イージング関数 (easeOutQuad)
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      const current = startVal + easeProgress * diff;

      // マイナス値にならないよう厳格にガード
      const safeVal = Math.max(startVal, Math.min(endVal, current));
      setCount(safeVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(endVal);
      }
    };

    requestAnimationFrame(updateCount);
  };

  const safeCount = Math.max(0, count);
  const formattedValue = decimals > 0 ? safeCount.toFixed(decimals) : Math.floor(safeCount);

  return (
    <span ref={elementRef} className="tabular-nums inline-block">
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}
