'use client';

import { forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  variant?: 'default' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  ariaLabel: string;
  isPressed?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon: Icon, variant = 'ghost', size = 'md', ariaLabel, isPressed, className, ...props }, ref) => {
    const sizeClasses = {
      sm: 'p-1.5',
      md: 'p-2',
      lg: 'p-3'
    };

    const iconSizes = {
      sm: 'w-4 h-4',
      md: 'w-5 h-5',
      lg: 'w-6 h-6'
    };

    const variantClasses = {
      default: 'bg-white hover:bg-gray-100',
      ghost: 'hover:bg-gray-100',
      outline: 'border border-black hover:bg-gray-100'
    };

    return (
      <button
        ref={ref}
        className={cn(
          'rounded-full transition-colors focus-visible-ring',
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
        aria-label={ariaLabel}
        aria-pressed={isPressed}
        {...props}
      >
        <Icon className={iconSizes[size]} aria-hidden="true" />
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
