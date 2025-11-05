// 悪い例: 重複したコード、DRY原則違反

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  supplierId: number;
}

export interface Supplier {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export class ProductService {
  private products: Product[] = [];
  private suppliers: Supplier[] = [];

  // 悪い例: 重複したフィルタリングロジック
  getProductsByName(name: string): Product[] {
    const result: Product[] = [];
    for (let i = 0; i < this.products.length; i++) {
      if (this.products[i].name.includes(name)) {
        result.push(this.products[i]);
      }
    }
    return result;
  }

  getProductsByCategory(category: string): Product[] {
    const result: Product[] = [];
    for (let i = 0; i < this.products.length; i++) {
      if (this.products[i].category === category) {
        result.push(this.products[i]);
      }
    }
    return result;
  }

  getProductsBySupplierId(supplierId: number): Product[] {
    const result: Product[] = [];
    for (let i = 0; i < this.products.length; i++) {
      if (this.products[i].supplierId === supplierId) {
        result.push(this.products[i]);
      }
    }
    return result;
  }

  getProductsByPriceRange(min: number, max: number): Product[] {
    const result: Product[] = [];
    for (let i = 0; i < this.products.length; i++) {
      if (this.products[i].price >= min && this.products[i].price <= max) {
        result.push(this.products[i]);
      }
    }
    return result;
  }

  // 悪い例: 重複したソートロジック
  sortProductsByNameAsc(): Product[] {
    const result = [...this.products];
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        if (result[i].name > result[j].name) {
          const temp = result[i];
          result[i] = result[j];
          result[j] = temp;
        }
      }
    }
    return result;
  }

  sortProductsByNameDesc(): Product[] {
    const result = [...this.products];
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        if (result[i].name < result[j].name) {
          const temp = result[i];
          result[i] = result[j];
          result[j] = temp;
        }
      }
    }
    return result;
  }

  sortProductsByPriceAsc(): Product[] {
    const result = [...this.products];
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        if (result[i].price > result[j].price) {
          const temp = result[i];
          result[i] = result[j];
          result[j] = temp;
        }
      }
    }
    return result;
  }

  sortProductsByPriceDesc(): Product[] {
    const result = [...this.products];
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        if (result[i].price < result[j].price) {
          const temp = result[i];
          result[i] = result[j];
          result[j] = temp;
        }
      }
    }
    return result;
  }

  // 悪い例: 重複したバリデーションロジック
  validateProductForCreate(product: Product): string | null {
    if (!product.name || product.name.trim() === '') {
      return '商品名を入力してください';
    }
    if (product.name.length > 100) {
      return '商品名は100文字以内で入力してください';
    }
    if (product.price <= 0) {
      return '価格は0より大きい値を入力してください';
    }
    if (product.price > 10000000) {
      return '価格は10,000,000以下で入力してください';
    }
    if (!product.category || product.category.trim() === '') {
      return 'カテゴリを入力してください';
    }
    if (product.stock < 0) {
      return '在庫数は0以上で入力してください';
    }
    return null;
  }

  validateProductForUpdate(product: Product): string | null {
    if (!product.name || product.name.trim() === '') {
      return '商品名を入力してください';
    }
    if (product.name.length > 100) {
      return '商品名は100文字以内で入力してください';
    }
    if (product.price <= 0) {
      return '価格は0より大きい値を入力してください';
    }
    if (product.price > 10000000) {
      return '価格は10,000,000以下で入力してください';
    }
    if (!product.category || product.category.trim() === '') {
      return 'カテゴリを入力してください';
    }
    if (product.stock < 0) {
      return '在庫数は0以上で入力してください';
    }
    if (product.id <= 0) {
      return '不正な商品IDです';
    }
    return null;
  }

  // 悪い例: 同じようなデータ変換処理
  convertToDisplayFormat1(product: Product): string {
    return `${product.name} - ¥${product.price.toLocaleString()} (在庫: ${product.stock})`;
  }

  convertToDisplayFormat2(product: Product): string {
    return `商品名: ${product.name}\n価格: ¥${product.price.toLocaleString()}\n在庫: ${product.stock}`;
  }

  convertToDisplayFormat3(product: Product): string {
    return `【${product.category}】${product.name} ¥${product.price.toLocaleString()} 在庫数: ${product.stock}`;
  }
}
