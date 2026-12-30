/**
 * Branded type for ProductId to prevent accidental mixing with other string IDs.
 * Ensures type-level safety for domain entities.
 */
export type ProductId = string & { readonly __brand: unique symbol };

/**
 * Factory to create a branded ProductId.
 * In production, this would come from a validated source.
 */
export function createProductId(id: string): ProductId {
  if (!id || id.trim().length === 0) {
    throw new Error('ProductId cannot be empty');
  }
  return id as ProductId;
}

/**
 * Discriminated union for product availability status.
 * Eliminates impossible states (e.g., discounted with no price).
 */
export type ProductStatus =
  | {
      readonly status: 'available';
      readonly stock: number;
    }
  | {
      readonly status: 'out_of_stock';
    }
  | {
      readonly status: 'discounted';
      readonly originalPrice: number;
      readonly discountPercent: number;
      readonly stock: number;
    };

/**
 * Core Product domain model. Sealed: all properties readonly.
 * Price is always the current selling price.
 */
export interface Product {
  readonly id: ProductId;
  readonly name: string;
  readonly price: number;
  readonly currency: 'EUR' | 'USD';
  readonly status: ProductStatus;
  readonly imageUrl?: string;
}

/**
 * Props for the ProductCard component.
 * Strictly typed; no optional any.
 */
export interface ProductCardProps {
  readonly product: Product;
  readonly onAddToCart?: (productId: ProductId) => void;
  readonly className?: string;
}
