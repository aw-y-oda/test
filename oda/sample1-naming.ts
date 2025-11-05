// 悪い例: 変数名が短すぎる、意味が不明、マジックナンバー

export class OrderProcessor {
  private d: Date;
  private x: number;
  private y: string;
  private z: boolean;

  constructor() {
    this.d = new Date();
    this.x = 0;
    this.y = '';
    this.z = false;
  }

  // 悪い例: 関数名が何をするのか不明
  f() {
    this.x = this.x + 1;
  }

  // 悪い例: マジックナンバーが散在
  g(p: number) {
    if (p > 100000) {
      return p * 0.1;
    } else if (p > 50000) {
      return p * 0.05;
    } else if (p > 10000) {
      return p * 0.03;
    }
    return 0;
  }

  // 悪い例: 意味不明な略語と条件
  chk() {
    if (this.x > 10) {
      this.z = true;
    }
    if (this.x > 20 && this.y.length > 5) {
      this.z = false;
    }
  }

  // 悪い例: any型とマジックナンバー
  calc(data: any) {
    let result = 0;
    if (data.t === 1) {
      result = data.a * 1.1;
    } else if (data.t === 2) {
      result = data.a * 1.08;
    } else if (data.t === 3) {
      result = data.a * 0.95;
    }
    return result;
  }

  // 悪い例: フラグ変数が多すぎる
  process(a: number, b: number, c: number) {
    const f1 = a > 100;
    const f2 = b > 200;
    const f3 = c > 300;
    const f4 = a + b > 500;
    const f5 = b + c > 600;
    const f6 = a + c > 700;

    if (f1 && f2 && f3) {
      return 1;
    } else if (f4 || f5) {
      return 2;
    } else if (f6) {
      return 3;
    }
    return 0;
  }
}

// 悪い例: グローバル変数的な使い方
let cnt = 0;
let flg = false;
let tmp: any = null;

export const inc = () => {
  cnt++;
};

export const reset = () => {
  cnt = 0;
  flg = false;
  tmp = null;
};

export const check = (val: number) => {
  if (val > 50) {
    flg = true;
    tmp = val * 2;
  }
};
