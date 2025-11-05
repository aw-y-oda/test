export class ApplicationManager {
  // ユーザー管理関連
  private users: any[] = [];
  private currentUser: any = null;
  private userSessions: Map<number, any> = new Map();

  // 商品管理関連
  private products: any[] = [];
  private productCategories: any[] = [];
  private productInventory: Map<number, number> = new Map();

  // 注文管理関連
  private orders: any[] = [];
  private orderStatuses: Map<number, string> = new Map();
  private shippingAddresses: Map<number, any> = new Map();

  // 決済関連
  private paymentMethods: any[] = [];
  private transactions: any[] = [];
  private refunds: any[] = [];

  // 通知関連
  private notifications: any[] = [];
  private emailQueue: any[] = [];
  private smsQueue: any[] = [];

  // レポート関連
  private salesReports: any[] = [];
  private userAnalytics: any[] = [];
  private inventoryReports: any[] = [];

  // 設定関連
  private appSettings: any = {};
  private userPreferences: Map<number, any> = new Map();
  private systemConfig: any = {};

  // ========== ユーザー管理メソッド ==========

  createUser(userData: any) {
    const user = {
      id: this.users.length + 1,
      ...userData,
      createdAt: new Date(),
    };
    this.users.push(user);
    return user;
  }

  updateUser(userId: number, updates: any) {
    const user = this.users.find((u) => u.id === userId);
    if (user) {
      Object.assign(user, updates);
    }
    return user;
  }

  deleteUser(userId: number) {
    this.users = this.users.filter((u) => u.id !== userId);
  }

  getUserById(userId: number) {
    return this.users.find((u) => u.id === userId);
  }

  authenticateUser(email: string, password: string) {
    const user = this.users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      this.currentUser = user;
      this.userSessions.set(user.id, { loginTime: new Date() });
    }
    return user;
  }

  logoutUser() {
    if (this.currentUser) {
      this.userSessions.delete(this.currentUser.id);
      this.currentUser = null;
    }
  }

  // ========== 商品管理メソッド ==========

  addProduct(productData: any) {
    const product = {
      id: this.products.length + 1,
      ...productData,
      createdAt: new Date(),
    };
    this.products.push(product);
    this.productInventory.set(product.id, productData.initialStock || 0);
    return product;
  }

  updateProduct(productId: number, updates: any) {
    const product = this.products.find((p) => p.id === productId);
    if (product) {
      Object.assign(product, updates);
    }
    return product;
  }

  deleteProduct(productId: number) {
    this.products = this.products.filter((p) => p.id !== productId);
    this.productInventory.delete(productId);
  }

  getProductById(productId: number) {
    return this.products.find((p) => p.id === productId);
  }

  updateInventory(productId: number, quantity: number) {
    const currentStock = this.productInventory.get(productId) || 0;
    this.productInventory.set(productId, currentStock + quantity);
  }

  checkInventory(productId: number) {
    return this.productInventory.get(productId) || 0;
  }

  // ========== 注文管理メソッド ==========

  createOrder(orderData: any) {
    const order = {
      id: this.orders.length + 1,
      ...orderData,
      createdAt: new Date(),
      status: "pending",
    };
    this.orders.push(order);
    this.orderStatuses.set(order.id, "pending");

    // 在庫を減らす
    for (const item of orderData.items) {
      this.updateInventory(item.productId, -item.quantity);
    }

    return order;
  }

  updateOrderStatus(orderId: number, status: string) {
    const order = this.orders.find((o) => o.id === orderId);
    if (order) {
      order.status = status;
      this.orderStatuses.set(orderId, status);
    }
  }

  cancelOrder(orderId: number) {
    const order = this.orders.find((o) => o.id === orderId);
    if (order) {
      order.status = "cancelled";
      // 在庫を戻す
      for (const item of order.items) {
        this.updateInventory(item.productId, item.quantity);
      }
    }
  }

  getOrderById(orderId: number) {
    return this.orders.find((o) => o.id === orderId);
  }

  getOrdersByUserId(userId: number) {
    return this.orders.filter((o) => o.userId === userId);
  }

  // ========== 決済管理メソッド ==========

  processPayment(orderId: number, paymentData: any) {
    const order = this.getOrderById(orderId);
    if (!order) {
      return { success: false, message: "注文が見つかりません" };
    }

    const transaction = {
      id: this.transactions.length + 1,
      orderId: orderId,
      amount: order.totalAmount,
      ...paymentData,
      processedAt: new Date(),
    };

    this.transactions.push(transaction);
    this.updateOrderStatus(orderId, "paid");

    return { success: true, transaction };
  }

  refundPayment(transactionId: number, reason: string) {
    const transaction = this.transactions.find((t) => t.id === transactionId);
    if (!transaction) {
      return { success: false, message: "取引が見つかりません" };
    }

    const refund = {
      id: this.refunds.length + 1,
      transactionId: transactionId,
      amount: transaction.amount,
      reason: reason,
      processedAt: new Date(),
    };

    this.refunds.push(refund);
    this.updateOrderStatus(transaction.orderId, "refunded");

    return { success: true, refund };
  }

  // ========== 通知管理メソッド ==========

  createNotification(userId: number, message: string, type: string) {
    const notification = {
      id: this.notifications.length + 1,
      userId: userId,
      message: message,
      type: type,
      isRead: false,
      createdAt: new Date(),
    };
    this.notifications.push(notification);
    return notification;
  }

  sendEmail(to: string, subject: string, body: string) {
    this.emailQueue.push({
      to: to,
      subject: subject,
      body: body,
      scheduledAt: new Date(),
    });
  }

  sendSMS(to: string, message: string) {
    this.smsQueue.push({
      to: to,
      message: message,
      scheduledAt: new Date(),
    });
  }

  markNotificationAsRead(notificationId: number) {
    const notification = this.notifications.find(
      (n) => n.id === notificationId
    );
    if (notification) {
      notification.isRead = true;
    }
  }

  // ========== レポート管理メソッド ==========

  generateSalesReport(startDate: Date, endDate: Date) {
    const ordersInRange = this.orders.filter((o) => {
      const orderDate = new Date(o.createdAt);
      return orderDate >= startDate && orderDate <= endDate;
    });

    const totalSales = ordersInRange.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    );
    const report = {
      startDate: startDate,
      endDate: endDate,
      totalOrders: ordersInRange.length,
      totalSales: totalSales,
      generatedAt: new Date(),
    };

    this.salesReports.push(report);
    return report;
  }

  generateUserAnalytics() {
    const analytics = {
      totalUsers: this.users.length,
      activeUsers: this.users.filter((u) => u.isActive).length,
      newUsersThisMonth: this.users.filter((u) => {
        const created = new Date(u.createdAt);
        const now = new Date();
        return (
          created.getMonth() === now.getMonth() &&
          created.getFullYear() === now.getFullYear()
        );
      }).length,
      generatedAt: new Date(),
    };

    this.userAnalytics.push(analytics);
    return analytics;
  }

  generateInventoryReport() {
    const report: any[] = [];
    this.products.forEach((product) => {
      const stock = this.productInventory.get(product.id) || 0;
      report.push({
        productId: product.id,
        productName: product.name,
        currentStock: stock,
        status:
          stock === 0 ? "out_of_stock" : stock < 10 ? "low_stock" : "in_stock",
      });
    });

    this.inventoryReports.push({
      items: report,
      generatedAt: new Date(),
    });

    return report;
  }

  // ========== 設定管理メソッド ==========

  updateAppSettings(settings: any) {
    this.appSettings = { ...this.appSettings, ...settings };
  }

  getAppSettings() {
    return this.appSettings;
  }

  updateUserPreferences(userId: number, preferences: any) {
    this.userPreferences.set(userId, preferences);
  }

  getUserPreferences(userId: number) {
    return this.userPreferences.get(userId);
  }

  updateSystemConfig(config: any) {
    this.systemConfig = { ...this.systemConfig, ...config };
  }

  getSystemConfig() {
    return this.systemConfig;
  }
}
