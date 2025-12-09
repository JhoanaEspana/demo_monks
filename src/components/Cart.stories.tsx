import type { Meta, StoryObj } from '@storybook/react';
import { Cart } from './Cart';
import type { CartItem } from '@/store/useCartStore';
import { useCartStore } from '@/store/useCartStore';

// Mock del store de Zustand
const mockCartItems: CartItem[] = [
  {
    id: 1,
    title: 'Premium Wireless Headphones',
    price: 299,
    image: 'https://images.unsplash.com/photo-1759459981078-35c1befc695b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9kdWN0c3xlbnwxfHx8fDE3NjUzMDE4NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Tech',
    rating: 5,
    inStock: true,
    stock: 45,
    quantity: 2,
    selectedSize: 'M',
    selectedColor: 'Black',
  },
  {
    id: 2,
    title: 'Designer Cotton Shirt',
    price: 89,
    image: 'https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmd8ZW58MXx8fHwxNzY1MjUzNzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Fashion',
    rating: 4,
    inStock: true,
    stock: 32,
    quantity: 1,
  },
  {
    id: 3,
    title: 'Modern Tech Gadget',
    price: 149,
    image: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZ2FkZ2V0fGVufDF8fHx8MTc2NTI1NDAwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Tech',
    rating: 4,
    inStock: true,
    stock: 20,
    quantity: 3,
    selectedColor: 'Silver',
  },
];

// Helper para crear decorator que configura el store
const withCartItems = (items: CartItem[]) => {
  return (Story: any) => {
    // Configurar localStorage ANTES del render
    if (typeof window !== 'undefined') {
      const storageData = {
        state: { items },
        version: 0,
      };
      localStorage.setItem('cart-storage', JSON.stringify(storageData));
      
      // Forzar actualización del store directamente
      useCartStore.setState({ items });
    }
    
    return <Story />;
  };
};

const meta: Meta<typeof Cart> = {
  title: 'Components/Cart',
  component: Cart,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Componente del carrito de compras que muestra los productos agregados, permite modificar cantidades, eliminar items y muestra el resumen del pedido. Los datos se persisten automáticamente en localStorage.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Cart>;

export const Empty: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Estado del carrito cuando no hay productos agregados. Muestra un mensaje invitando al usuario a explorar productos.',
      },
    },
  },
  decorators: [withCartItems([])],
};

export const WithItems: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Carrito con varios productos agregados. Muestra la lista de productos, cantidades y el resumen del pedido.',
      },
    },
  },
  decorators: [withCartItems(mockCartItems)],
};

export const SingleItem: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Carrito con un solo producto agregado.',
      },
    },
  },
  decorators: [withCartItems([mockCartItems[0]])],
};

export const WithVariants: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Carrito con productos que tienen variantes (talla y color).',
      },
    },
  },
  decorators: [
    withCartItems([
      {
        ...mockCartItems[0],
        selectedSize: 'L',
        selectedColor: 'Black',
      },
      {
        ...mockCartItems[0],
        id: 4,
        selectedSize: 'M',
        selectedColor: 'White',
      },
    ]),
  ],
};

export const LargeQuantity: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Carrito con productos que tienen cantidades altas.',
      },
    },
  },
  decorators: [
    withCartItems([
      {
        ...mockCartItems[0],
        quantity: 10,
      },
      {
        ...mockCartItems[1],
        quantity: 5,
      },
    ]),
  ],
};
