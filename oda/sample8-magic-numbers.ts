// 悪い例: マジックナンバーとハードコードされた値

export function calculatePrice(quantity: number, customerType: string): number {
  let price = quantity * 1000;

  if (customerType === 'premium') {
    price = price * 0.8;
  } else if (customerType === 'regular') {
    price = price * 0.9;
  } else if (customerType === 'new') {
    price = price * 0.95;
  }

  if (quantity > 10) {
    price = price * 0.95;
  } else if (quantity > 5) {
    price = price * 0.97;
  }

  if (price > 50000) {
    price = price + 500;
  }

  return Math.floor(price);
}

// 良い例: 定数を使用して意味を明確にする

const PRICING = {
  BASE_UNIT_PRICE: 1000,
  DISCOUNT_RATE: {
    PREMIUM: 0.8,
    REGULAR: 0.9,
    NEW: 0.95,
  },
  BULK_DISCOUNT: {
    LARGE: { threshold: 10, rate: 0.95 },
    MEDIUM: { threshold: 5, rate: 0.97 },
  },
  SHIPPING: {
    FREE_THRESHOLD: 50000,
    FEE: 500,
  },
} as const;

type CustomerType = 'premium' | 'regular' | 'new';

export function calculatePriceRefactored(quantity: number, customerType: CustomerType): number {
  let price = quantity * PRICING.BASE_UNIT_PRICE;

  price = applyCustomerDiscount(price, customerType);
  price = applyBulkDiscount(price, quantity);
  price = addShippingFee(price);

  return Math.floor(price);
}

function applyCustomerDiscount(price: number, customerType: CustomerType): number {
  const discountRate = PRICING.DISCOUNT_RATE[customerType.toUpperCase() as keyof typeof PRICING.DISCOUNT_RATE];
  return price * discountRate;
}

function applyBulkDiscount(price: number, quantity: number): number {
  if (quantity > PRICING.BULK_DISCOUNT.LARGE.threshold) {
    return price * PRICING.BULK_DISCOUNT.LARGE.rate;
  }
  if (quantity > PRICING.BULK_DISCOUNT.MEDIUM.threshold) {
    return price * PRICING.BULK_DISCOUNT.MEDIUM.rate;
  }
  return price;
}

function addShippingFee(price: number): number {
  if (price > PRICING.SHIPPING.FREE_THRESHOLD) {
    return price + PRICING.SHIPPING.FEE;
  }
  return price;
}
