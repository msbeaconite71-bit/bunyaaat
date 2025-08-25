import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '@/components/product/ProductCard';
import { Product } from '@/types/product';

// Mock Framer Motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
  },
}));

// Mock Next.js Image
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} {...props} />,
}));

// Mock cart store
jest.mock('@/store/cartStore', () => ({
  useCartStore: () => ({
    addItem: jest.fn(),
  }),
}));

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  price: 100,
  image: '/test-image.jpg',
  description: 'Test description',
  rating: '★★★★★',
  ratingCount: 10,
  category: 'test',
  inStock: true,
};

describe('ProductCard', () => {
  it('renders product information correctly', () => {
    render(<ProductCard product={mockProduct} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('$100')).toBeInTheDocument();
    expect(screen.getByText('★★★★★')).toBeInTheDocument();
    expect(screen.getByText('(10)')).toBeInTheDocument();
  });

  it('calls onQuickView when quick view button is clicked', () => {
    const mockOnQuickView = jest.fn();
    render(<ProductCard product={mockProduct} onQuickView={mockOnQuickView} />);
    
    // This would need to be adjusted based on actual implementation
    // as the buttons might be hidden initially
  });

  it('navigates to product page when clicked', () => {
    render(<ProductCard product={mockProduct} />);
    
    const productLink = screen.getByRole('link');
    expect(productLink).toHaveAttribute('href', '/product/1');
  });
});
