// 悪い例: 型定義が不適切、計算ロジックが散在

// 悪い例: スネークケースの使用、型が適切でない
export interface user_data {
  user_id: number;
  user_name: string;
  user_email: string;
  user_age: number;
  user_address: string;
  user_phone: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
  total_orders: number;
  total_spent: number;
  last_login: string;
}

// 悪い例: any型の乱用
export class UserDataProcessor {
  private userData: any;
  private settings: any;

  constructor(data: any) {
    this.userData = data;
    this.settings = {};
  }

  // 悪い例: 複雑な計算ロジックがそのまま書かれている
  getUserDisplayName(user: user_data): string {
    return user.user_name.toUpperCase().trim().substring(0, 20);
  }

  getUserAgeCategory(user: user_data): string {
    if (user.user_age < 20) {
      return '10代以下';
    } else if (user.user_age >= 20 && user.user_age < 30) {
      return '20代';
    } else if (user.user_age >= 30 && user.user_age < 40) {
      return '30代';
    } else if (user.user_age >= 40 && user.user_age < 50) {
      return '40代';
    } else if (user.user_age >= 50 && user.user_age < 60) {
      return '50代';
    } else {
      return '60代以上';
    }
  }

  getFormattedDate(user: user_data): string {
    const date = new Date(user.created_at);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  }

  getFormattedPhone(user: user_data): string {
    const phone = user.user_phone.replace(/-/g, '');
    return `${phone.substring(0, 3)}-${phone.substring(3, 7)}-${phone.substring(7, 11)}`;
  }

  // 悪い例: 複雑な条件判定がそのまま書かれている
  getUserStatus(user: user_data): string {
    if (user.is_active === true && user.total_orders > 0 && user.total_spent > 10000) {
      const lastLogin = new Date(user.last_login);
      const today = new Date();
      const daysSinceLogin = Math.floor((today.getTime() - lastLogin.getTime()) / (1000 * 60 * 60 * 24));

      if (daysSinceLogin <= 7) {
        return 'アクティブユーザー';
      } else if (daysSinceLogin <= 30) {
        return '通常ユーザー';
      } else {
        return '休眠ユーザー';
      }
    } else if (user.is_active === false) {
      return '無効ユーザー';
    } else {
      return '新規ユーザー';
    }
  }

  // 悪い例: ビジネスロジックが直接書かれている
  calculateLoyaltyPoints(user: user_data): number {
    let points = 0;

    if (user.total_spent >= 100000) {
      points = user.total_spent * 0.05;
    } else if (user.total_spent >= 50000) {
      points = user.total_spent * 0.03;
    } else if (user.total_spent >= 10000) {
      points = user.total_spent * 0.01;
    }

    if (user.total_orders >= 50) {
      points = points * 1.5;
    } else if (user.total_orders >= 20) {
      points = points * 1.3;
    } else if (user.total_orders >= 10) {
      points = points * 1.1;
    }

    return Math.floor(points);
  }

  // 悪い例: フォーマット処理が複雑
  formatUserInfo(user: user_data): string {
    const name = user.user_name.toUpperCase().trim();
    const age = user.user_age > 0 ? `${user.user_age}歳` : '不明';
    const email = user.user_email.toLowerCase().trim();
    const address = user.user_address ? user.user_address : '未設定';
    const phone = this.getFormattedPhone(user);
    const createdDate = this.getFormattedDate(user);
    const status = user.is_active ? 'アクティブ' : '無効';
    const orders = `${user.total_orders}回`;
    const spent = `¥${user.total_spent.toLocaleString()}`;

    return `【ユーザー情報】\n名前: ${name}\n年齢: ${age}\nメール: ${email}\n住所: ${address}\n電話: ${phone}\n登録日: ${createdDate}\nステータス: ${status}\n注文回数: ${orders}\n累計購入額: ${spent}`;
  }

  // 悪い例: マジックナンバーと複雑な計算
  calculateShippingFee(user: user_data, orderAmount: number): number {
    let fee = 0;

    if (user.total_orders >= 100) {
      fee = 0;
    } else if (user.total_orders >= 50) {
      if (orderAmount >= 5000) {
        fee = 0;
      } else {
        fee = 300;
      }
    } else if (user.total_orders >= 20) {
      if (orderAmount >= 5000) {
        fee = 300;
      } else {
        fee = 500;
      }
    } else {
      if (orderAmount >= 10000) {
        fee = 0;
      } else if (orderAmount >= 5000) {
        fee = 500;
      } else {
        fee = 800;
      }
    }

    return fee;
  }

  // 悪い例: 不適切な型、複雑なロジック
  processUserAction(action: any, user: user_data): any {
    const result: any = {};

    if (action.type === 'purchase') {
      result.points = this.calculateLoyaltyPoints(user);
      result.newTotalSpent = user.total_spent + action.amount;
      result.newTotalOrders = user.total_orders + 1;
      result.shippingFee = this.calculateShippingFee(user, action.amount);
    } else if (action.type === 'return') {
      result.refundAmount = action.amount * 0.9;
      result.newTotalSpent = user.total_spent - action.amount;
      result.newTotalOrders = user.total_orders - 1;
    } else if (action.type === 'review') {
      result.bonusPoints = 100;
    }

    return result;
  }
}
