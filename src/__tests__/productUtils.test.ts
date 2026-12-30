import { createProductId, type Product, type ProductStatus } from '../types/product';
import { getDisplayPrice, getStatusLabel, canAddToCart } from '../utils/productUtils';

describe('productUtils', () => {
  const baseProduct: Omit<Product, 'status'> = {
    id: createProductId('prod-123'),
    name: 'Test Product',
    price: 100,
    currency: 'EUR',
  };

  describe('getDisplayPrice', () => {
    it('returns base price for available product', () => {
      const product: Product = {
        ...baseProduct,
        status: { status: 'available', stock: 5 },
      };
      expect(getDisplayPrice(product)).toBe(100);
    });

    it('returns base price for out_of_stock', () => {
      const product: Product = {
        ...baseProduct,
        status: { status: 'out_of_stock' },
      };
      expect(getDisplayPrice(product)).toBe(100);
    });

    it('calculates discounted price correctly', () => {
      const status: ProductStatus = {
        status: 'discounted',
        originalPrice: 100,
        discountPercent: 20,
        stock: 3,
      };
      const product: Product = { ...baseProduct, price: 80, status };
      // Function prefers computation from original + discount
      expect(getDisplayPrice(product)).toBe(80);
    });
  });

  describe('getStatusLabel', () => {
    it('shows "In Stock" when stock > 10', () => {
      const status: ProductStatus = { status: 'available', stock: 15 };
      expect(getStatusLabel(status)).toBe('In Stock');
    });

    it('shows remaining count when low stock', () => {
      const status: ProductStatus = { status: 'available', stock: 3 };
      expect(getStatusLabel(status)).toBe('Only 3 left');
    });

    it('shows Out of Stock', () => {
      const status: ProductStatus = { status: 'out_of_stock' };
      expect(getStatusLabel(status)).toBe('Out of Stock');
    });

    it('shows discount percentage', () => {
      const status: ProductStatus = {
        status: 'discounted',
        originalPrice: 50,
        discountPercent: 15,
        stock: 10,
      };
      expect(getStatusLabel(status)).toBe('15% OFF');
    });
  });

  describe('canAddToCart', () => {
    it('returns true for available with stock', () => {
      const status: ProductStatus = { status: 'available', stock: 1 };
      expect(canAddToCart(status)).toBe(true);
    });

    it('returns false for available with zero stock', () => {
      const status: ProductStatus = { status: 'available', stock: 0 };
      expect(canAddToCart(status)).toBe(false);
    });

    it('returns false for out_of_stock', () => {
      const status: ProductStatus = { status: 'out_of_stock' };
      expect(canAddToCart(status)).toBe(false);
    });

    it('returns true for discounted with stock', () => {
      const status: ProductStatus = {
        status: 'discounted',
        originalPrice: 100,
        discountPercent: 10,
        stock: 5,
      };
      expect(canAddToCart(status)).toBe(true);
    });
  });
});
