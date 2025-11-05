// 悪い例: ループを使った非効率な配列操作

type Order = {
  id: string;
  customerId: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  createdAt: Date;
};

export function getTotalAmount(orders: Order[]): number {
  let total = 0;
  for (let i = 0; i < orders.length; i++) {
    total = total + orders[i].amount;
  }
  return total;
}

export function getCompletedOrders(orders: Order[]): Order[] {
  const result: Order[] = [];
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === 'completed') {
      result.push(orders[i]);
    }
  }
  return result;
}

export function getOrderIds(orders: Order[]): string[] {
  const ids: string[] = [];
  for (let i = 0; i < orders.length; i++) {
    ids.push(orders[i].id);
  }
  return ids;
}

export function getCompletedOrderTotal(orders: Order[]): number {
  let total = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === 'completed') {
      total = total + orders[i].amount;
    }
  }
  return total;
}

export function hasLargeOrder(orders: Order[]): boolean {
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].amount > 100000) {
      return true;
    }
  }
  return false;
}

export function findOrderById(orders: Order[], id: string): Order | null {
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].id === id) {
      return orders[i];
    }
  }
  return null;
}

// 良い例: 配列メソッドを使った読みやすい操作

export function getTotalAmountRefactored(orders: Order[]): number {
  return orders.reduce((total, order) => total + order.amount, 0);
}

export function getCompletedOrdersRefactored(orders: Order[]): Order[] {
  return orders.filter((order) => order.status === 'completed');
}

export function getOrderIdsRefactored(orders: Order[]): string[] {
  return orders.map((order) => order.id);
}

export function getCompletedOrderTotalRefactored(orders: Order[]): number {
  return orders.filter((order) => order.status === 'completed').reduce((total, order) => total + order.amount, 0);
}

export function hasLargeOrderRefactored(orders: Order[]): boolean {
  return orders.some((order) => order.amount > 100000);
}

export function findOrderByIdRefactored(orders: Order[], id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}

// さらに実践的な例

type CustomerOrderSummary = {
  customerId: string;
  totalAmount: number;
  orderCount: number;
};

export function getCustomerSummaryBad(orders: Order[]): CustomerOrderSummary[] {
  const summaryMap: { [key: string]: CustomerOrderSummary } = {};

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    if (!summaryMap[order.customerId]) {
      summaryMap[order.customerId] = {
        customerId: order.customerId,
        totalAmount: 0,
        orderCount: 0,
      };
    }
    summaryMap[order.customerId].totalAmount += order.amount;
    summaryMap[order.customerId].orderCount += 1;
  }

  const result: CustomerOrderSummary[] = [];
  for (const key in summaryMap) {
    result.push(summaryMap[key]);
  }

  return result;
}

export function getCustomerSummaryRefactored(orders: Order[]): CustomerOrderSummary[] {
  const summaryMap = orders.reduce((map, order) => {
    const existing = map.get(order.customerId);

    if (existing) {
      existing.totalAmount += order.amount;
      existing.orderCount += 1;
    } else {
      map.set(order.customerId, {
        customerId: order.customerId,
        totalAmount: order.amount,
        orderCount: 1,
      });
    }

    return map;
  }, new Map<string, CustomerOrderSummary>());

  return Array.from(summaryMap.values());
}
