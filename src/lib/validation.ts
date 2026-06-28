import { verifyCsrfToken } from '../security/csrf';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\+?[0-9 ()-]{10,20}$/;
const citizenIdRegex = /^AUR-[0-9]{4}-[0-9]{4}$/;

export function passwordScore(password: string): number {
  let score = 0;
  if (password.length >= 12) score += 1;
  if (/[a-zа-я]/i.test(password)) score += 1;
  if (/[A-ZА-Я]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-zА-Яа-я0-9]/.test(password)) score += 1;
  return score;
}

export function validatePassword(password: string): string | null {
  if (passwordScore(password) < 5) {
    return 'Пароль должен быть не короче 12 символов и содержать буквы, цифры и спецсимвол.';
  }
  return null;
}

export function validateLogin(input: { identifier: string; password: string; otp: string }): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.identifier.trim()) {
    errors.identifier = 'Введите email или ID гражданина.';
  }

  if (!input.password) {
    errors.password = 'Введите пароль.';
  }

  if (!/^[0-9]{6}$/.test(input.otp)) {
    errors.otp = 'Введите 6-значный код подтверждения.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateRegistration(input: {
  fullName: string;
  birthDate: string;
  email: string;
  phone: string;
  citizenId: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.fullName.trim().split(/\s+/).length < 2) {
    errors.fullName = 'Укажите имя и фамилию.';
  }

  if (!input.birthDate) {
    errors.birthDate = 'Укажите дату рождения.';
  }

  if (!emailRegex.test(input.email)) {
    errors.email = 'Введите корректный email.';
  }

  if (!phoneRegex.test(input.phone)) {
    errors.phone = 'Введите корректный номер телефона.';
  }

  if (!citizenIdRegex.test(input.citizenId)) {
    errors.citizenId = 'Формат ID: AUR-0000-0000.';
  }

  const passwordError = validatePassword(input.password);
  if (passwordError) {
    errors.password = passwordError;
  }

  if (input.password !== input.confirmPassword) {
    errors.confirmPassword = 'Пароли должны совпадать.';
  }

  if (!input.acceptedTerms) {
    errors.acceptedTerms = 'Необходимо согласиться с условиями.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateApplication(input: { serviceId: string; description: string; csrf: string; expectedCsrf?: string }): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.serviceId) {
    errors.serviceId = 'Выберите услугу.';
  }

  if (input.description.trim().length < 20) {
    errors.description = 'Описание должно содержать минимум 20 символов.';
  }

  if (!/^[a-f0-9]{32}$/.test(input.csrf) || !input.expectedCsrf || !verifyCsrfToken(input.expectedCsrf, input.csrf)) {
    errors.csrf = 'Защитный токен формы недействителен.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
