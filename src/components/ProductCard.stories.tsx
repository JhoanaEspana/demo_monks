import type { Meta, StoryObj } from '@storybook/react';
import { ProductCard } from './ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Components/ProductCard',
  component: ProductCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    id: {
      control: 'number',
      description: 'Unique product identifier',
    },
    title: {
      control: 'text',
      description: 'Product title',
    },
    price: {
      control: 'number',
      description: 'Product price in USD',
    },
    image: {
      control: 'text',
      description: 'Product image URL',
    },
    category: {
      control: 'text',
      description: 'Product category',
    },
    rating: {
      control: { type: 'range', min: 1, max: 5, step: 1 },
      description: 'Product rating (1-5 stars)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {
    id: 1,
    title: 'Premium Wireless Headphones',
    price: 299,
    image: 'https://images.unsplash.com/photo-1759459981078-35c1befc695b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjUzMDE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Tech',
    rating: 5,
    inStock: true,
    stock: 45,
  },
};

export const Fashion: Story = {
  args: {
    id: 2,
    title: 'Designer Cotton Shirt',
    price: 89,
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY1MjUzNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Fashion',
    rating: 4,
    inStock: true,
    stock: 32,
  },
};

export const LowRating: Story = {
  args: {
    id: 3,
    title: 'Basic Product',
    price: 49,
    image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZ2FkZ2V0fGVufDF8fHx8MTc2NTI1NDAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Home',
    rating: 2,
    inStock: true,
    stock: 10,
  },
};

