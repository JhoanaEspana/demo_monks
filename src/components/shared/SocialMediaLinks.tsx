import { Facebook, Instagram, Twitter, Mail, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
}

export interface SocialMediaLinksProps {
  links?: SocialLink[];
  className?: string;
}

const defaultLinks: SocialLink[] = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Mail, label: 'Email', href: '#' },
];

export function SocialMediaLinks({ links = defaultLinks, className }: SocialMediaLinksProps) {
  return (
    <div
      className={cn('flex gap-4', className)}
      role="list"
      aria-label="Enlaces de redes sociales"
    >
      {links.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          className="hover:text-gray-300 transition-colors focus-visible-ring rounded"
          aria-label={label}
        >
          <Icon className="w-5 h-5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
