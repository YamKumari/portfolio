import React from 'react';
import { useInView } from 'react-intersection-observer';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Section = ({ id, className, children }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        'py-20 md:py-28 px-6 md:px-12 max-w-5xl mx-auto opacity-0',
        inView && 'animate-fade-up',
        className
      )}
    >
      {children}
    </section>
  );
};

export default Section;
