// 悪い例: Boolean引数が多すぎて意味が不明

export function createUser(
  name: string,
  email: string,
  isAdmin: boolean,
  isActive: boolean,
  sendEmail: boolean,
  validateEmail: boolean,
): void {
  console.log('ユーザー作成:', name, email, isAdmin, isActive, sendEmail, validateEmail);
}

export function processData(data: string[], sort: boolean, filter: boolean, dedupe: boolean): string[] {
  let result = [...data];

  if (sort) {
    result = result.sort();
  }

  if (filter) {
    result = result.filter((item) => item.length > 0);
  }

  if (dedupe) {
    result = [...new Set(result)];
  }

  return result;
}

export function saveDocument(content: string, overwrite: boolean, backup: boolean): void {
  console.log('保存:', content, overwrite, backup);
}

// 良い例: 明示的なオプションオブジェクトを使用

type UserRole = 'admin' | 'user';
type UserStatus = 'active' | 'inactive';

type CreateUserOptions = {
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  emailNotification: {
    sendWelcomeEmail: boolean;
    validateEmailAddress: boolean;
  };
};

export function createUserRefactored(options: CreateUserOptions): void {
  console.log('ユーザー作成:', options);
}

type ProcessDataOptions = {
  shouldSort: boolean;
  shouldFilterEmpty: boolean;
  shouldRemoveDuplicates: boolean;
};

export function processDataRefactored(data: string[], options: ProcessDataOptions): string[] {
  let result = [...data];

  if (options.shouldSort) {
    result = result.sort();
  }

  if (options.shouldFilterEmpty) {
    result = result.filter((item) => item.length > 0);
  }

  if (options.shouldRemoveDuplicates) {
    result = [...new Set(result)];
  }

  return result;
}

type SaveMode = 'create' | 'overwrite';
type BackupOption = 'with-backup' | 'no-backup';

export function saveDocumentRefactored(content: string, mode: SaveMode, backup: BackupOption): void {
  console.log('保存:', { content, mode, backup });
}

// 使用例の比較

// 悪い例: 何をしているのか不明
createUser('田中太郎', 'tanaka@example.com', true, false, true, false);
processData(['a', 'b', 'c'], true, false, true);
saveDocument('内容', true, false);

// 良い例: 意図が明確
createUserRefactored({
  name: '田中太郎',
  email: 'tanaka@example.com',
  role: 'admin',
  status: 'inactive',
  emailNotification: {
    sendWelcomeEmail: true,
    validateEmailAddress: false,
  },
});

processDataRefactored(['a', 'b', 'c'], {
  shouldSort: true,
  shouldFilterEmpty: false,
  shouldRemoveDuplicates: true,
});

saveDocumentRefactored('内容', 'overwrite', 'no-backup');
