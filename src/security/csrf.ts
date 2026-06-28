export function createCsrfToken(seed = crypto.getRandomValues(new Uint8Array(16))): string {
  return Array.from(seed, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function createFormCsrfPair(): { expected: string; submitted: string } {
  const token = createCsrfToken();
  return { expected: token, submitted: token };
}

export function verifyCsrfToken(expected: string, actual: string): boolean {
  if (!expected || !actual || expected.length !== actual.length) {
    return false;
  }

  let result = 0;
  for (let index = 0; index < expected.length; index += 1) {
    result |= expected.charCodeAt(index) ^ actual.charCodeAt(index);
  }
  return result === 0;
}
