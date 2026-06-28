export function safeErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message === 'Доступ запрещен.') {
    return error.message;
  }

  return 'Запрос не может быть обработан. Проверьте данные и повторите попытку.';
}
