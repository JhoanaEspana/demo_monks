import { render, screen } from '@testing-library/react';
import { Header } from '../Header';

// Mock Next.js Link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock store
jest.mock('@/store/useCartStore', () => ({
  useCartStore: jest.fn(() => ({
    getTotalItems: jest.fn(() => 3),
  })),
}));

describe('Header', () => {
  it('renders navigation links', () => {
    render(<Header />);

    expect(screen.getByText('StyleHub')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /shop/i })).toBeInTheDocument();
  });

  it('displays cart item count', () => {
    render(<Header />);

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('has proper navigation structure', () => {
    render(<Header />);

    const nav = screen.getByRole('navigation');
    expect(nav).toHaveAttribute('aria-label', 'Main navigation');
  });

  it('has accessible cart button', () => {
    render(<Header />);

    const cartLink = screen.getByRole('link', { name: /shopping cart/i });
    expect(cartLink).toBeInTheDocument();
  });
});

