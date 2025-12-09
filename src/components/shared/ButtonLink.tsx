import Link from 'next/link';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({
    href,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    icon,
    iconPosition = 'right',
    className,
    children,
    ...props
  }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-full transition-colors focus-visible-ring';

    const variantClasses = {
      primary: 'bg-black text-white hover:bg-gray-800',
      secondary: 'bg-gray-100 text-black hover:bg-gray-200',
      outline: 'border border-black hover:bg-gray-100',
      ghost: 'hover:bg-gray-100'
    };

    const sizeClasses = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-8 py-3',
      lg: 'px-10 py-4 text-lg'
    };

    return (
      <Link
        ref={ref}
        href={href}
        className={cn(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {icon && iconPosition === 'left' && icon}
        {children}
        {icon && iconPosition === 'right' && icon}
      </Link>
    );
  }
);

ButtonLink.displayName = 'ButtonLink';
