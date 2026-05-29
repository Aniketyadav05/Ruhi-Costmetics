import { useState, useEffect } from 'react';

export function AnimatedCounter({ value, prefix = '', duration = 1000 }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // If value is not a number, just set it directly
    const target = parseFloat(String(value).replace(/[^0-9.-]+/g,""));
    if (isNaN(target)) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const increment = target / (duration / 16); // 60fps
    
    const animate = () => {
      start += increment;
      if (start >= target) {
        setDisplayValue(target);
      } else {
        setDisplayValue(Math.ceil(start));
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  // Format the number back with commas if needed
  const formatted = typeof displayValue === 'number' 
    ? new Intl.NumberFormat('en-IN').format(displayValue) 
    : displayValue;

  return <span>{prefix}{formatted}</span>;
}
