export interface FileCheckResult {
  accepted: boolean;
  reason: string;
}

const allowedTypes = new Set(['application/pdf', 'image/png', 'image/jpeg']);
const allowedExtensions = new Set(['pdf', 'png', 'jpg', 'jpeg']);
const blockedInnerExtensions = new Set(['exe', 'js', 'cmd', 'bat', 'ps1', 'vbs', 'sh', 'html', 'svg']);
const maxSizeBytes = 5 * 1024 * 1024;

export function validateUploadFile(file: Pick<File, 'name' | 'size' | 'type'>): FileCheckResult {
  const parts = file.name.toLowerCase().split('.');
  const extension = parts.at(-1) ?? '';

  if (!file.name || /[\\/:\0]/.test(file.name)) {
    return { accepted: false, reason: 'Имя файла содержит недопустимые символы.' };
  }

  if (file.size <= 0) {
    return { accepted: false, reason: 'Пустые файлы не принимаются.' };
  }

  if (parts.slice(0, -1).some((part) => blockedInnerExtensions.has(part))) {
    return { accepted: false, reason: 'Файл похож на замаскированный исполняемый документ.' };
  }

  if (!allowedTypes.has(file.type)) {
    return { accepted: false, reason: 'Разрешены только PDF, PNG и JPEG.' };
  }

  if (!allowedExtensions.has(extension)) {
    return { accepted: false, reason: 'Расширение файла не соответствует политике.' };
  }

  if (file.size > maxSizeBytes) {
    return { accepted: false, reason: 'Файл превышает лимит 5 МБ.' };
  }

  return { accepted: true, reason: 'Файл прошел базовую проверку.' };
}
