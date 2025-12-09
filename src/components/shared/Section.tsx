import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  background?: 'white' | 'gray' | 'gradient';
  ariaLabelledBy?: string;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ spacing = 'lg', background = 'white', ariaLabelledBy, className, children, ...props }, ref) => {
    const spacingClasses = {
      none: '',
      sm: 'py-8',
      md: 'py-12',
      lg: 'py-16',
      xl: 'py-24'
    };

    const backgroundClasses = {
      white: 'bg-white',
      gray: 'bg-gray-50',
      gradient: 'bg-gradient-to-br from-gray-50 to-gray-100'
    };

    return (
      <section
        ref={ref}
        className={cn(
          spacingClasses[spacing],
          backgroundClasses[background],
          className
        )}
        aria-labelledby={ariaLabelledBy}
        {...props}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';
