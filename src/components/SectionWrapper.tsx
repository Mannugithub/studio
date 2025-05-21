import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionWrapperProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function SectionWrapper({ children, title, subtitle, className, id, ...props }: SectionWrapperProps) {
  return (
    <section id={id} className={cn('py-16 md:py-20 lg:py-24', className)} {...props}>
      <div className="container mx-auto px-4 md:px-6">
        {(title || subtitle) && (
          <div className="mb-10 md:mb-14 text-center">
            {title && <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl">{title}</h2>}
            {subtitle && <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground sm:mt-4 md:text-xl">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
