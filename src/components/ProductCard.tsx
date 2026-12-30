import type { ProductCardProps } from '../types/product';
import { getDisplayPrice, getStatusLabel, canAddToCart } from '../utils/productUtils';

/**
 * Senior-level ProductCard component.
 * - Strict props typing
 * - Discriminated union handling via pure utils
 * - Tailwind for styling (assumes Tailwind is available in consuming app)
 * - Accessible, semantic markup
 * - No any, no implicit any
 */
export function ProductCard({ product, onAddToCart, className = '' }: ProductCardProps) {
  const displayPrice = getDisplayPrice(product);
  const statusLabel = getStatusLabel(product.status);
  const isAddable = canAddToCart(product.status);

  const handleAdd = () => {
    if (isAddable && onAddToCart) {
      onAddToCart(product.id);
    }
  };

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md ${className}`}
      aria-labelledby={`product-${product.id}-name`}
    >
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-4">
        <h3
          id={`product-${product.id}-name`}
          className="text-lg font-semibold text-gray-900"
        >
          {product.name}
        </h3>
        <p className="mt-1 text-2xl font-bold text-gray-900">
          {displayPrice.toFixed(2)} {product.currency}
        </p>
        <span
          className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
            product.status.status === 'out_of_stock'
              ? 'bg-red-100 text-red-800'
              : product.status.status === 'discounted'
              ? 'bg-green-100 text-green-800'
              : 'bg-blue-100 text-blue-800'
          }`}
        >
          {statusLabel}
        </span>
        <button
          type="button"
          onClick={handleAdd}
          disabled={!isAddable}
          className={`mt-4 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            isAddable
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'cursor-not-allowed bg-gray-200 text-gray-500'
          }`}
          aria-disabled={!isAddable}
        >
          {isAddable ? 'Add to Cart' : 'Unavailable'}
        </button>
      </div>
    </article>
  );
}
