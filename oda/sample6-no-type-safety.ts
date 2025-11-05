// 悪い例: any型の乱用、型安全性がない、unknown型の不適切な扱い

export const fetchUserData = async (id: any) => {
  const response: any = await fetch(`/api/users/${id}`);
  const data: any = await response.json();
  return data;
};

export const fetchProductList = async (categoryId: any, page: any, limit: any) => {
  const params: any = { categoryId, page, limit };
  const response: any = await fetch(`/api/products?${new URLSearchParams(params)}`);
  const data: any = await response.json();
  return data;
};

export const processData = (data: any) => {
  const result: any = {};
  result.name = data.name;
  result.age = data.age;
  result.email = data.email;
  return result;
};

export const transformOrderData = (order: any) => {
  const transformed: any = {};
  transformed.id = order.orderId;
  transformed.customer = order.customerName;
  transformed.total = order.totalAmount;
  transformed.items = order.orderItems.map((item: any) => ({
    id: item.productId,
    name: item.productName,
    qty: item.quantity,
  }));
  return transformed;
};

export const calculateAge = (birthDate: any) => {
  const today: any = new Date();
  const birth: any = new Date(birthDate);
  let age: any = today.getFullYear() - birth.getFullYear();
  const monthDiff: any = today.getMonth() - birth.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }

  return age;
};

export const calculateDiscount = (price: any, customerType: any) => {
  let discount: any = 0;
  if (customerType === 'premium') {
    discount = price * 0.2;
  } else if (customerType === 'regular') {
    discount = price * 0.1;
  }
  return discount;
};

// 悪い例: unknown型を適切に処理していない、型ガードなし
export const parseJson = (jsonString: string) => {
  const data: unknown = JSON.parse(jsonString);
  return data.name;
};

export const parseConfig = (configString: string) => {
  const config: unknown = JSON.parse(configString);
  return {
    apiUrl: config.apiUrl,
    timeout: config.timeout,
    retryCount: config.retryCount,
  };
};

export const getUserFromResponse = (response: unknown) => {
  return {
    id: response.data.user.id,
    name: response.data.user.name,
    email: response.data.user.email,
  };
};

// 悪い例: 型アサーションの乱用
export const mergeData = (data1: any, data2: any): any => {
  return { ...data1, ...data2 };
};

export const filterItems = (items: any[], condition: any): any[] => {
  return items.filter((item: any) => item.value > condition);
};

// 悪い例: 戻り値の型が不明確
export const processComplexData = (input: any) => {
  if (input.type === 'A') {
    return { result: input.value * 2, status: 'success' };
  } else if (input.type === 'B') {
    return { data: input.items, count: input.items.length };
  } else {
    return null;
  }
};

// 悪い例: オブジェクトの型チェックなし
export const updateUserSettings = (settings: any) => {
  const updated: any = { ...settings };
  updated.theme = settings.theme || 'light';
  updated.language = settings.language || 'ja';
  updated.notifications = settings.notifications || true;
  return updated;
};
