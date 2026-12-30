import type { Product, ProductStatus } from '../types/product';

/**
 * Calculates the effective display price based on status.
 * Pure function, fully typed, no side effects.
 */
export function getDisplayPrice(product: Product): number {
  const { status, price } = product;

  switch (status.status) {
    case 'available':
    case 'out_of_stock':
      return price;
    case 'discounted': {
      const discounted = status.originalPrice * (1 - status.discountPercent / 100);
      // Prefer the explicit price if provided, else compute
      return Math.round(discounted * 100) / 100;
    }
    default: {
      // Exhaustiveness check
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

/**
 * Returns a human-readable status label.
 */
export function getStatusLabel(status: ProductStatus): string {
  switch (status.status) {
    case 'available':
      return status.stock > 10 ? 'In Stock' : `Only ${status.stock} left`;
    case 'out_of_stock':
      return 'Out of Stock';
    case 'discounted':
      return `${status.discountPercent}% OFF`;
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

/**
 * Determines if the product can be added to cart.
 */
export function canAddToCart(status: ProductStatus): boolean {
  switch (status.status) {
    case 'available':
    case 'discounted':
      return status.stock > 0;
    case 'out_of_stock':
      return false;
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}
