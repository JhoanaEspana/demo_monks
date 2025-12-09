import { render, screen } from '@testing-library/react';
import { StarRating } from '../StarRating';

describe('StarRating', () => {
  it('renders correct number of filled stars', () => {
    const { container } = render(<StarRating rating={4} />);
    const filledStars = container.querySelectorAll('.fill-yellow-400');
    expect(filledStars).toHaveLength(4);
  });

  it('displays correct aria-label', () => {
    render(<StarRating rating={3} maxRating={5} />);
    expect(screen.getByLabelText('Calificación: 3 de 5 estrellas')).toBeInTheDocument();
  });

  it('shows rating label when showLabel is true', () => {
    render(<StarRating rating={5} showLabel={true} />);
    expect(screen.getByText('(5.0)')).toBeInTheDocument();
  });

  it('hides rating label when showLabel is false', () => {
    render(<StarRating rating={5} showLabel={false} />);
    expect(screen.queryByText('(5.0)')).not.toBeInTheDocument();
  });

  it('handles different max ratings', () => {
    const { container } = render(<StarRating rating={3} maxRating={10} />);
    const allStars = container.querySelectorAll('svg');
    expect(allStars).toHaveLength(10);
  });

  it('applies custom className', () => {
    const { container } = render(<StarRating rating={4} className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
