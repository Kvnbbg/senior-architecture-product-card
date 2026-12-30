# Senior Architecture Product Card

Strictly typed, isolated React component demonstrating senior-level TypeScript practices:

- Branded types (`ProductId`)
- Discriminated unions for product status (impossible states eliminated)
- Exhaustive switch checks (`never`)
- Readonly sealed models
- Pure, testable utility functions
- 100% unit test coverage on logic
- Tailwind-ready, accessible markup

## Stack
- TypeScript (strict mode + extra flags)
- React 18
- Jest + ts-jest
- Tailwind CSS (consumer-side)

## Usage
```tsx
import { ProductCard, createProductId, type Product } from './path';

const product: Product = {
  id: createProductId('p-001'),
  name: 'Premium Widget',
  price: 49.99,
  currency: 'EUR',
  status: { status: 'discounted', originalPrice: 59.99, discountPercent: 17, stock: 8 },
};

<ProductCard product={product} onAddToCart={(id) => console.log(id)} />
```

## Tests
All logic is covered. Run `npm test` — suite must pass 100%.
