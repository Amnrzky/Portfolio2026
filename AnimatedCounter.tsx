import React, { useEffect, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ value }) => {
  const [current, setCurrent] = useState<string>('0');

  useEffect(() => {
    // Regular expression to extract optional prefix, numeric part (integer or decimal), and optional suffix
    const match = value.match(/^([^0-9.]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setCurrent(value);
      return;
    }

    const prefix = match[1] || '';
    const numericStr = match[2];
    const suffix = match[3] || '';
    
    const targetValue = parseFloat(numericStr);
    const isDecimal = numericStr.includes('.');
    const decimalPlaces = isDecimal ? numericStr.split('.')[1].length : 0;

    let startTimestamp: number | null = null;
    const duration = 2000; // Animation duration in milliseconds (2 seconds)

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing pattern: easeOutQuad for elegant decelerating transition
      const easeProgress = progress * (2 - progress);
      const currentValue = easeProgress * targetValue;
      
      // Format number to match design decimals exactly
      const formattedNumber = currentValue.toFixed(decimalPlaces);
      
      setCurrent(`${prefix}${formattedNumber}${suffix}`);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        // Enforce exact final representation when animation complete
        setCurrent(value);
      }
    };

    const animFrame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animFrame);
  }, [value]);

  return <span>{current}</span>;
};
