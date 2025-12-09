import { render, screen } from '@testing-library/react';
import { ProductCard } from '../ProductCard';

// Mock Next.js Link
jest.mock('next/link', () => {
  return ({ children, href }: { children: React.ReactNode; href: string }) => {
    return <a href={href}>{children}</a>;
  };
});

// Mock stores
jest.mock('@/store/useCartStore', () => ({
  useCartStore: jest.fn(() => ({
    addItem: jest.fn(),
  })),
}));

jest.mock('@/store/useFavoritesStore', () => ({
  useFavoritesStore: jest.fn(() => ({
    toggleFavorite: jest.fn(),
    isFavorite: jest.fn(() => false),
  })),
}));

const mockProduct = {
  id: 1,
  title: 'Test Product',
  price: 99,
  image: 'https://example.com/image.jpg',
  category: 'Test',
  rating: 4,
  inStock: true,
  stock: 10,
};

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard {...mockProduct} />);

    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$99')).toBeInTheDocument();
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('has correct link to product detail page', () => {
    render(<ProductCard {...mockProduct} />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/products/1');
  });

  it('displays correct rating stars', () => {
    render(<ProductCard {...mockProduct} rating={5} />);

    const stars = screen.getAllByText('★');
    expect(stars).toHaveLength(5);
  });

  it('has accessible labels', () => {
    render(<ProductCard {...mockProduct} />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('aria-label', 'View details for Test Product');
  });
});

