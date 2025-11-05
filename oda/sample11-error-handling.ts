export function parseUserAge(input: string): number {
  const age = parseInt(input);
  return age;
}

export async function fetchUserData(
  userId: string
): Promise<{ name: string; age: number }> {
  const response = await fetch(`/api/users/${userId}`);
  const data = await response.json();
  return data;
}

export function divideNumbers(a: number, b: number): number {
  return a / b;
}

export function processUserInput(input: string): {
  status: string;
  value?: number;
  error?: string;
} {
  try {
    const num = parseInt(input);
    if (num < 0) {
      return { status: "error", error: "negative" };
    }
    if (num > 100) {
      return { status: "error", error: "too large" };
    }
    return { status: "success", value: num };
  } catch (e) {
    return { status: "error", error: "invalid" };
  }
}

export function parseUserAgeRefactored(input: string): number {
  const age = parseInt(input, 10);

  if (isNaN(age)) {
    throw new Error(`無効な年齢の入力値です: ${input}`);
  }

  if (age < 0 || age > 150) {
    throw new Error(`年齢の範囲が不正です: ${age}`);
  }

  return age;
}

type FetchUserDataResult =
  | { success: true; data: { name: string; age: number } }
  | { success: false; error: string };

export async function fetchUserDataRefactored(
  userId: string
): Promise<FetchUserDataResult> {
  try {
    const response = await fetch(`/api/users/${userId}`);

    if (!response.ok) {
      return {
        success: false,
        error: `ユーザー情報の取得に失敗しました (ステータス: ${response.status})`,
      };
    }

    const data = await response.json();

    if (!data.name || typeof data.age !== "number") {
      return {
        success: false,
        error: "ユーザーデータの形式が不正です",
      };
    }

    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "不明なエラーが発生しました",
    };
  }
}

export function divideNumbersRefactored(a: number, b: number): number {
  if (b === 0) {
    throw new Error("0で割ることはできません");
  }

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error("有限数のみ計算可能です");
  }

  return a / b;
}

type ProcessResult =
  | { success: true; value: number }
  | {
      success: false;
      errorType: "PARSE_ERROR" | "NEGATIVE_VALUE" | "VALUE_TOO_LARGE";
      message: string;
    };

export function processUserInputRefactored(input: string): ProcessResult {
  const num = parseInt(input, 10);

  if (isNaN(num)) {
    return {
      success: false,
      errorType: "PARSE_ERROR",
      message: "数値として解析できません",
    };
  }

  if (num < 0) {
    return {
      success: false,
      errorType: "NEGATIVE_VALUE",
      message: "負の値は許可されていません",
    };
  }

  if (num > 100) {
    return {
      success: false,
      errorType: "VALUE_TOO_LARGE",
      message: "値が大きすぎます (最大: 100)",
    };
  }

  return { success: true, value: num };
}
