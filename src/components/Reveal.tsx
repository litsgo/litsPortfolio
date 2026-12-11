import { CSSProperties, ReactNode } from 'react';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

type Variant = 'up' | 'left' | 'right' | 'zoom';

const hidden: Record<Variant, string> = {
  up: 'opacity-0 translate-y-10',
  left: 'opacity-0 -translate-x-10',
  right: 'opacity-0 translate-x-10',
  zoom: 'opacity-0 scale-90',
};

interface RevealProps {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

// Wraps content so it animates in individually when scrolled into view
const Reveal = ({ children, variant = 'up', delay = 0, className, style }: RevealProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn(
        'reveal transition-all duration-700',
        inView ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0' : cn(hidden[variant], 'blur-sm'),
        className
      )}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
};

export default Reveal;
