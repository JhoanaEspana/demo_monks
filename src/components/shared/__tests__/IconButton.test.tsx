import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Heart } from 'lucide-react';
import { IconButton } from '../IconButton';

describe('IconButton', () => {
  it('renders with correct aria-label', () => {
    render(<IconButton icon={Heart} ariaLabel="Añadir a favoritos" />);
    expect(screen.getByLabelText('Añadir a favoritos')).toBeInTheDocument();
  });

  it('applies correct variant styles', () => {
    const { container } = render(
      <IconButton icon={Heart} ariaLabel="Test" variant="outline" />
    );
    expect(container.firstChild).toHaveClass('border border-black');
  });

  it('handles click events', async () => {
    const handleClick = jest.fn();
    render(<IconButton icon={Heart} ariaLabel="Test" onClick={handleClick} />);

    await userEvent.click(screen.getByLabelText('Test'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('shows pressed state when isPressed is true', () => {
    render(<IconButton icon={Heart} ariaLabel="Test" isPressed={true} />);
    expect(screen.getByLabelText('Test')).toHaveAttribute('aria-pressed', 'true');
  });

  it('applies correct size classes', () => {
    const { container } = render(
      <IconButton icon={Heart} ariaLabel="Test" size="lg" />
    );
    expect(container.firstChild).toHaveClass('p-3');
  });

  it('can be disabled', () => {
    render(<IconButton icon={Heart} ariaLabel="Test" disabled />);
    expect(screen.getByLabelText('Test')).toBeDisabled();
  });
});
