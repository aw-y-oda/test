// 悪い例: null/undefinedのチェックが不十分

type User = {
  id: string;
  name: string;
  email: string;
  company?: {
    name: string;
    address?: {
      prefecture: string;
      city: string;
    };
  };
};

export function getUserCompanyCity(user: User): string {
  return user.company.address.city;
}

export function formatUserInfo(user: User): string {
  const companyName = user.company.name;
  const city = user.company.address.city;
  return `${user.name} (${companyName} - ${city})`;
}

export function getEmailDomain(user: User): string {
  return user.email.split('@')[1];
}

// 良い例: 適切なnull/undefinedチェック

export function getUserCompanyCityRefactored(user: User): string {
  if (!user.company?.address?.city) {
    return '不明';
  }
  return user.company.address.city;
}

export function formatUserInfoRefactored(user: User): string {
  const companyInfo = user.company
    ? `${user.company.name}${user.company.address ? ` - ${user.company.address.city}` : ''}`
    : '所属なし';

  return `${user.name} (${companyInfo})`;
}

export function getEmailDomainRefactored(user: User): string {
  if (!user.email) {
    throw new Error('メールアドレスが設定されていません');
  }

  const parts = user.email.split('@');
  if (parts.length !== 2) {
    throw new Error('無効なメールアドレス形式です');
  }

  return parts[1];
}

// さらに良い例: 型でnullを排除

type RequiredUser = {
  id: string;
  name: string;
  email: string;
  company: {
    name: string;
    address: {
      prefecture: string;
      city: string;
    };
  };
};

export function getUserCompanyCityBest(user: RequiredUser): string {
  return user.company.address.city;
}
