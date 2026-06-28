# AureliaGov Portal

Портфолио-проект: демонстрационный государственный портал для выдуманной Республики Аурелия. Проект показывает, как может выглядеть современный портал госуслуг с каталогом сервисов, личным кабинетом, заявками, уведомлениями, страницами поддержки и отдельным Security Center.

Проект сделан как frontend-демо на React и TypeScript. Он не подключается к реальным государственным API, не хранит реальные персональные данные и не содержит эксплуатационных security-payload.

## Цель проекта

AureliaGov Portal создан как учебный и портфолио-кейс по разработке интерфейса для критически важного публичного сервиса. Основной акцент сделан на:

- понятной навигации и многостраничной структуре;
- строгом интерфейсе в стиле государственного портала;
- адаптивной верстке для desktop и mobile;
- светлой и темной теме;
- базовой доступности интерфейса;
- демонстрации security by design на уровне SPA;
- отдельном разделе Security Center для защитных аудитов.

## Основные возможности

- Главная страница с поиском услуг, популярными сервисами, новостями и важными уведомлениями.
- Регистрация гражданина с валидацией полей и проверкой сложности пароля.
- Авторизация с демо-2FA, ограничением попыток входа и безопасными сообщениями об ошибках.
- Личный кабинет с профилем, статусом верификации, заявлениями, уведомлениями и избранными услугами.
- Каталог услуг по категориям: документы, налоги, медицина, образование, транспорт, бизнес, недвижимость и социальная поддержка.
- Страница конкретной услуги с описанием, сроками, стоимостью, документами и формой заявления.
- Страницы заявлений, уведомлений, настроек безопасности, поддержки, новостей, политики конфиденциальности, 403 и 404.
- Security Center с 10 защитными модулями аудита.
- Демо-RBAC для ролей `guest`, `citizen`, `verified_citizen`, `agency_worker`, `admin`, `security_auditor`.

## Security Center

Раздел Security Center моделирует защитные проверки и отчеты:

1. MCP Tool Poisoning Audit
2. SBOM Supply Chain Analysis
3. Terraform Security Audit
4. Kubernetes kube-bench
5. Kubernetes RBAC Audit
6. Kubernetes RBAC Privilege Escalation Audit
7. API Gateway Log Analysis
8. Web Server Intrusion Log Analysis
9. Kubernetes Audit Log Analysis
10. Vector & Embedding Weakness Assessment

Все модули являются демонстрационными и защитными. Они показывают безопасные обобщенные findings и рекомендации без инструкций по эксплуатации уязвимостей.

## Реализованные меры безопасности

- TypeScript strict mode.
- Content Security Policy без `unsafe-inline`.
- Запрет `dangerouslySetInnerHTML` через ESLint rule.
- Валидация форм регистрации, входа и подачи заявления.
- Client-side RBAC для демонстрационного ограничения доступа.
- Демо-2FA и единые сообщения об ошибках входа.
- Rate limiting с сохранением активных lockout windows в браузере.
- 30-минутная демо-сессия с автоистечением.
- CSRF-токены для форм: генерация, проверка совпадения и ротация после успешной отправки.
- Output encoding helper для пользовательского текста.
- Проверка загружаемых файлов по MIME type, расширению, размеру, пустому файлу, опасным символам пути и замаскированным расширениям.
- Audit log model и демо-журнал событий.
- `.env.example` без реальных секретов.

Важно: это SPA без backend. В production авторизация, сессии, RBAC, CSRF, rate limiting и upload validation должны принудительно выполняться на сервере.

## Технологии

- React 19
- TypeScript
- Vite
- CSS
- ESLint
- Vitest
- pnpm

## Структура проекта

```text
src/
  components/       UI-компоненты
  data/             seed/mock-данные
  features/auth/    демо-аутентификация
  lib/              валидация
  security/         RBAC, CSRF, rate limiting, upload checks, policies
  styles/           глобальные стили
  tests/            unit/security tests
  types/            доменные типы
```

## Страницы

- `/` — главная
- `/login` — вход
- `/register` — регистрация
- `/dashboard` — личный кабинет
- `/services` — каталог услуг
- `/services/:id` — страница услуги
- `/applications` — заявления
- `/notifications` — уведомления
- `/security-settings` — настройки безопасности
- `/support` — поддержка
- `/news` и `/news/:id` — новости
- `/privacy` — политика конфиденциальности
- `/admin` — демо-админ-панель
- `/security-center` и `/security-center/:id` — модули Security Center
- `/403`, `/404` — страницы ошибок

## Локальный запуск

```bash
pnpm install
pnpm run dev
```

Обычно приложение доступно по адресу:

```text
http://127.0.0.1:5173
```

## Проверки

```bash
pnpm run typecheck
pnpm run lint
pnpm run test
pnpm run build
pnpm audit
```

На момент последней проверки:

- TypeScript: passed
- ESLint: passed
- Vitest: 10 tests passed
- Production build: passed
- pnpm audit: 0 known vulnerabilities

## Ограничения

- Проект является frontend-only демо.
- Нет реального backend API, базы данных и production session store.
- Нет реальных государственных интеграций.
- Все данные являются mock/seed-данными.
- Security Center показывает демонстрационные отчеты, а не результаты реального сканирования инфраструктуры.

## Что можно улучшить дальше

- Добавить backend API на Node.js/Express или Next.js.
- Подключить Prisma и SQLite/PostgreSQL.
- Реализовать httpOnly secure sessions.
- Добавить серверный RBAC и server-side CSRF.
- Подключить генерацию CycloneDX/SPDX SBOM.
- Добавить e2e-тесты и CI pipeline.
- Подготовить скриншоты интерфейса для README.

## Статус

Портфолио-проект готов к демонстрации как frontend/security-oriented SPA.
