// 悪い例: 状態の変更と副作用

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export function applyDiscount(products: Product[], discountRate: number): Product[] {
  for (let i = 0; i < products.length; i++) {
    products[i].price = products[i].price * (1 - discountRate);
  }
  return products;
}

export function decreaseStock(product: Product, quantity: number): void {
  product.stock = product.stock - quantity;
}

export function processOrder(products: Product[], orderItems: { id: string; quantity: number }[]): number {
  let total = 0;

  for (let i = 0; i < orderItems.length; i++) {
    const item = orderItems[i];
    const product = products.find((p) => p.id === item.id);
    if (product) {
      total += product.price * item.quantity;
      product.stock -= item.quantity;
    }
  }

  return total;
}

// 良い例: イミュータブルな操作

export function applyDiscountRefactored(products: Product[], discountRate: number): Product[] {
  return products.map((product) => ({
    ...product,
    price: product.price * (1 - discountRate),
  }));
}

export function decreaseStockRefactored(product: Product, quantity: number): Product {
  return {
    ...product,
    stock: product.stock - quantity,
  };
}

type OrderResult = {
  total: number;
  updatedProducts: Product[];
  errors: string[];
};

export function processOrderRefactored(
  products: Product[],
  orderItems: { id: string; quantity: number }[],
): OrderResult {
  const errors: string[] = [];
  let total = 0;

  const updatedProducts = products.map((product) => {
    const orderItem = orderItems.find((item) => item.id === product.id);

    if (!orderItem) {
      return product;
    }

    if (product.stock < orderItem.quantity) {
      errors.push(`${product.name}の在庫が不足しています`);
      return product;
    }

    total += product.price * orderItem.quantity;

    return {
      ...product,
      stock: product.stock - orderItem.quantity,
    };
  });

  return {
    total,
    updatedProducts,
    errors,
  };
}
