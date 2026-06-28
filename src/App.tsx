import { Breadcrumbs } from './components/Breadcrumbs';
import { Layout } from './components/Layout';
import { StatusBadge } from './components/StatusBadge';
import {
  applications,
  auditLogs,
  demoProfile,
  news,
  notifications,
  securityModules,
  serviceCategories,
  services
} from './data/demoData';
import { useAuth } from './features/auth/useAuth';
import { validateApplication, validateLogin, validateRegistration } from './lib/validation';
import { createFormCsrfPair } from './security/csrf';
import { validateUploadFile } from './security/fileUpload';
import { canAccessService, hasPermission } from './security/rbac';
import { encodeHtml, normalizeText } from './security/sanitize';
import type { CitizenProfile } from './types/domain';
import { useState } from 'react';

export function App() {
  const path = window.location.pathname;
  const moduleMatch = path.match(/^\/security-center\/([^/]+)$/);
  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  const newsMatch = path.match(/^\/news\/([^/]+)$/);

  let page: React.ReactNode;
  if (path === '/') page = <HomePage />;
  else if (path === '/login') page = <LoginPage />;
  else if (path === '/register') page = <RegisterPage />;
  else if (path === '/dashboard') page = <DashboardPage />;
  else if (path === '/services') page = <ServicesPage />;
  else if (serviceMatch?.[1]) page = <ServiceDetailPage id={serviceMatch[1]} />;
  else if (path === '/applications') page = <ApplicationsPage />;
  else if (path === '/notifications') page = <NotificationsPage />;
  else if (path === '/security-settings') page = <SecuritySettingsPage />;
  else if (path === '/support') page = <SupportPage />;
  else if (path === '/news') page = <NewsPage />;
  else if (newsMatch?.[1]) page = <NewsDetailPage id={newsMatch[1]} />;
  else if (path === '/privacy') page = <PrivacyPage />;
  else if (path === '/admin') page = <AdminPage />;
  else if (path === '/security-center') page = <SecurityCenterPage />;
  else if (moduleMatch?.[1]) page = <SecurityModulePage id={moduleMatch[1]} />;
  else if (path === '/403') page = <ForbiddenPage />;
  else page = <NotFoundPage />;

  return <Layout>{page}</Layout>;
}

function HomePage() {
  const [query, setQuery] = useState('');
  const results = services.filter((service) => service.title.toLowerCase().includes(query.toLowerCase())).slice(0, 4);

  return (
    <>
      <section className="hero-band">
        <div className="hero-content">
          <p className="eyebrow">Единый портал Республики Аурелия</p>
          <h1>AureliaGov Portal</h1>
          <p>Получайте государственные услуги, отслеживайте заявления и управляйте цифровым профилем в защищенном демо-пространстве.</p>
          <form className="search-panel" role="search">
            <label htmlFor="service-search">Поиск по услугам</label>
            <div className="search-row">
              <input id="service-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Например: паспорт, налоги, клиника" />
              <a className="button primary" href="/services">Найти</a>
            </div>
            {query && (
              <div className="search-results">
                {results.map((service) => (
                  <a key={service.id} href={`/services/${service.id}`}>{service.title}</a>
                ))}
              </div>
            )}
          </form>
        </div>
        <div className="hero-panel" aria-label="Сводка портала">
          <strong>99.98%</strong>
          <span>доступность сервисов</span>
          <strong>10</strong>
          <span>модулей Security Center</span>
        </div>
      </section>
      <section className="content-band">
        <div className="section-heading">
          <h2>Популярные услуги</h2>
          <a href="/services">Все услуги</a>
        </div>
        <div className="card-grid">
          {services.slice(0, 6).map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
      <section className="split-band">
        <div>
          <h2>Важные уведомления</h2>
          <div className="stack">
            {notifications.map((item) => (
              <article className="notice" key={item.id}>
                <StatusBadge label={item.type} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <h2>Новости правительства</h2>
          <div className="stack">
            {news.map((item) => (
              <article className="news-line" key={item.id}>
                <time>{item.publishedAt}</time>
                <a href={`/news/${item.id}`}>{item.title}</a>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="content-band">
        <h2>Быстрые ссылки</h2>
        <div className="quick-links">
          {serviceCategories.slice(0, 8).map((category) => (
            <a key={category} href="/services">{category}</a>
          ))}
        </div>
      </section>
    </>
  );
}

function LoginPage() {
  const { login } = useAuth();
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({ identifier: '', password: '', otp: '' });
  const validation = validateLogin(form);

  return (
    <AuthShell title="Безопасный вход" note="Демо-сессия использует rate limiting, 2FA-проверку и одинаковые сообщения об ошибках без раскрытия существования аккаунта.">
      <form
        className="form-grid"
        onSubmit={(event) => {
          event.preventDefault();
          if (!validation.valid) {
            setMessage('Проверьте заполнение полей.');
            return;
          }
          const result = login(form.identifier, form.password, form.otp);
          setMessage(result.message);
          if (result.ok) window.history.pushState(null, '', '/dashboard');
        }}
      >
        <Field label="Email или ID гражданина" error={validation.errors.identifier}>
          <input value={form.identifier} onChange={(event) => setForm({ ...form, identifier: event.target.value })} autoComplete="username" />
        </Field>
        <Field label="Пароль" error={validation.errors.password}>
          <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} autoComplete="current-password" />
        </Field>
        <Field label="Код 2FA" error={validation.errors.otp}>
          <input inputMode="numeric" value={form.otp} onChange={(event) => setForm({ ...form, otp: event.target.value.replace(/\D/g, '').slice(0, 6) })} placeholder="000000" />
        </Field>
        <p className="security-note">Никогда не сообщайте код подтверждения сотрудникам поддержки. В демо-проекте пароль не сохраняется.</p>
        <button className="button primary wide" type="submit">Войти</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
    </AuthShell>
  );
}

function RegisterPage() {
  const { registerDemo } = useAuth();
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    fullName: '',
    birthDate: '',
    email: '',
    phone: '',
    citizenId: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false
  });
  const validation = validateRegistration(form);

  return (
    <AuthShell title="Регистрация гражданина" note="Форма демонстрирует строгую валидацию, политику сложности пароля и согласие на обработку данных.">
      <form
        className="form-grid two"
        onSubmit={(event) => {
          event.preventDefault();
          if (!validation.valid) {
            setMessage('Исправьте ошибки в форме.');
            return;
          }
          const profile: CitizenProfile = {
            ...demoProfile,
            fullName: normalizeText(form.fullName, 100),
            email: form.email,
            phone: form.phone,
            citizenId: form.citizenId,
            verificationStatus: 'pending',
            roles: ['citizen']
          };
          registerDemo(profile);
          setMessage('Демо-профиль создан. Статус верификации: ожидает проверки.');
        }}
      >
        <Field label="ФИО" error={validation.errors.fullName}><input value={form.fullName} onChange={(event) => setForm({ ...form, fullName: event.target.value })} /></Field>
        <Field label="Дата рождения" error={validation.errors.birthDate}><input type="date" value={form.birthDate} onChange={(event) => setForm({ ...form, birthDate: event.target.value })} /></Field>
        <Field label="Email" error={validation.errors.email}><input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></Field>
        <Field label="Телефон" error={validation.errors.phone}><input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></Field>
        <Field label="ID гражданина" error={validation.errors.citizenId}><input placeholder="AUR-0000-0000" value={form.citizenId} onChange={(event) => setForm({ ...form, citizenId: event.target.value.toUpperCase() })} /></Field>
        <Field label="Пароль" error={validation.errors.password}><input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></Field>
        <Field label="Подтверждение пароля" error={validation.errors.confirmPassword}><input type="password" value={form.confirmPassword} onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })} /></Field>
        <label className="checkbox-row">
          <input type="checkbox" checked={form.acceptedTerms} onChange={(event) => setForm({ ...form, acceptedTerms: event.target.checked })} />
          Согласен с условиями и политикой конфиденциальности
        </label>
        {validation.errors.acceptedTerms && <p className="field-error">{validation.errors.acceptedTerms}</p>}
        <button className="button primary wide" type="submit">Создать профиль</button>
        {message && <p className="form-message" role="status">{message}</p>}
      </form>
    </AuthShell>
  );
}

function DashboardPage() {
  const { profile } = useAuth();
  const current = profile ?? demoProfile;

  return (
    <PageFrame title="Личный кабинет" subtitle="Профиль гражданина, последние заявления, уведомления и избранные услуги.">
      <div className="dashboard-grid">
        <section className="panel">
          <h2>{current.fullName}</h2>
          <p>{current.email}</p>
          <p>ID: {current.citizenId}</p>
          <StatusBadge label={`Верификация: ${current.verificationStatus}`} />
        </section>
        <section className="panel">
          <h2>Настройки безопасности</h2>
          <p>2FA включена, активных сессий: 2, журнал входов обновлен.</p>
          <a className="button ghost" href="/security-settings">Открыть</a>
        </section>
      </div>
      <DataTable
        title="Последние заявления"
        headers={['Номер', 'Услуга', 'Дата', 'Статус']}
        rows={applications.map((item) => [item.id, item.serviceTitle, item.submittedAt, item.status])}
      />
      <div className="card-grid">
        {services.slice(0, 3).map((service) => <ServiceCard key={service.id} service={service} />)}
      </div>
    </PageFrame>
  );
}

function ServicesPage() {
  const [category, setCategory] = useState('Все');
  const visible = category === 'Все' ? services : services.filter((service) => service.category === category);

  return (
    <PageFrame title="Каталог услуг" subtitle="Государственные сервисы по категориям, срокам, стоимости и уровню доступа.">
      <div className="tabs">
        {['Все', ...serviceCategories].map((item) => (
          <button className={item === category ? 'active' : ''} type="button" key={item} onClick={() => setCategory(item)}>{item}</button>
        ))}
      </div>
      <div className="card-grid">
        {visible.map((service) => <ServiceCard key={service.id} service={service} />)}
      </div>
    </PageFrame>
  );
}

function ServiceDetailPage({ id }: { id: string }) {
  const { roles } = useAuth();
  const service = services.find((item) => item.id === id);
  const [csrf, setCsrf] = useState(() => createFormCsrfPair());
  const [description, setDescription] = useState('');
  const [message, setMessage] = useState('');
  const [fileMessage, setFileMessage] = useState('');

  if (!service) return <NotFoundPage />;
  if (!canAccessService(roles, service.accessLevel)) return <ForbiddenPage />;

  return (
    <PageFrame title={service.title} subtitle={service.description} breadcrumbs={[{ href: '/services', label: 'Услуги' }]}>
      <div className="detail-grid">
        <section className="panel">
          <h2>Информация</h2>
          <p><strong>Кто может получить:</strong> граждане с уровнем доступа {service.accessLevel}.</p>
          <p><strong>Срок:</strong> {service.processingTime}</p>
          <p><strong>Стоимость:</strong> {service.cost}</p>
          <h3>Необходимые документы</h3>
          <ul>{service.documents.map((doc) => <li key={doc}>{doc}</li>)}</ul>
          <h3>Пошаговая инструкция</h3>
          <ol>
            <li>Проверьте данные профиля.</li>
            <li>Заполните заявление и приложите документы.</li>
            <li>Отправьте форму и отслеживайте статус в кабинете.</li>
          </ol>
        </section>
        <section className="panel">
          <h2>Форма заявления</h2>
          <form
            className="form-grid"
            onSubmit={(event) => {
              event.preventDefault();
              const validation = validateApplication({ serviceId: service.id, description, csrf: csrf.submitted, expectedCsrf: csrf.expected });
              if (validation.valid) {
                setCsrf(createFormCsrfPair());
              }
              setMessage(validation.valid ? `Заявление подготовлено: ${encodeHtml(normalizeText(description, 80))}` : Object.values(validation.errors)[0] ?? 'Проверьте форму.');
            }}
          >
            <input type="hidden" value={csrf.submitted} />
            <label>
              Описание запроса
              <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} />
            </label>
            <label>
              Документ
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  setFileMessage(file ? validateUploadFile(file).reason : '');
                }}
              />
            </label>
            {fileMessage && <p className="security-note">{fileMessage}</p>}
            <button className="button primary" type="submit">Отправить заявление</button>
            {message && <p className="form-message" role="status">{message}</p>}
          </form>
        </section>
      </div>
      <section className="panel">
        <h2>Статус заявления</h2>
        <p>После отправки демо-заявка появится в разделе заявлений со статусом "Отправлено".</p>
      </section>
    </PageFrame>
  );
}

function ApplicationsPage() {
  return (
    <PageFrame title="Заявления" subtitle="История обращений, статусы и изменения.">
      <DataTable
        title="Поданные заявления"
        headers={['Номер', 'Тип услуги', 'Дата подачи', 'Текущий статус', 'История']}
        rows={applications.map((item) => [item.id, item.serviceTitle, item.submittedAt, item.status, item.history.join(' → ')])}
      />
    </PageFrame>
  );
}

function NotificationsPage() {
  return (
    <PageFrame title="Уведомления" subtitle="Системные сообщения, статусы заявлений и предупреждения безопасности.">
      <div className="stack">
        {notifications.map((item) => (
          <article className="panel" key={item.id}>
            <StatusBadge label={item.type} />
            <h2>{item.title}</h2>
            <p>{item.body}</p>
            <time>{item.createdAt}</time>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

function SecuritySettingsPage() {
  return (
    <PageFrame title="Настройки безопасности" subtitle="Пароль, 2FA, активные сессии и история входов.">
      <div className="detail-grid">
        <section className="panel">
          <h2>Смена пароля</h2>
          <p>Пароль проверяется по политике сложности и никогда не отображается в открытом виде.</p>
          <button className="button primary" type="button">Обновить пароль</button>
        </section>
        <section className="panel">
          <h2>Двухфакторная авторизация</h2>
          <label className="checkbox-row"><input type="checkbox" defaultChecked /> Включена</label>
          <p className="security-note">Отключение потребует подтверждения текущей сессии.</p>
        </section>
      </div>
      <DataTable title="Активные сессии" headers={['Устройство', 'IP', 'Последняя активность']} rows={[['Desktop browser', '192.0.2.10', 'сейчас'], ['Mobile browser', '192.0.2.44', '2 часа назад']]} />
      <DataTable title="История входов" headers={['Дата', 'Событие', 'Риск']} rows={[['2026-06-27', 'Успешный вход', 'Low'], ['2026-06-25', 'Серия неуспешных попыток заблокирована', 'High']]} />
      <button className="button danger" type="button">Завершить все сессии</button>
    </PageFrame>
  );
}

function SupportPage() {
  const [fileMessage, setFileMessage] = useState('');
  return (
    <PageFrame title="Поддержка" subtitle="FAQ, обращение в поддержку и статус обращений.">
      <section className="faq">
        {['Как проверить статус заявления?', 'Как включить 2FA?', 'Какие файлы можно загружать?'].map((question) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>Используйте соответствующий раздел портала. Демо-форма применяет безопасную валидацию и не отправляет реальные данные.</p>
          </details>
        ))}
      </section>
      <form className="panel form-grid">
        <label>Тема обращения<select><option>Техническая проблема</option><option>Статус заявления</option><option>Безопасность аккаунта</option></select></label>
        <label>Описание проблемы<textarea rows={5} /></label>
        <label>Файл<input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(event) => {
          const file = event.target.files?.[0];
          setFileMessage(file ? validateUploadFile(file).reason : '');
        }} /></label>
        {fileMessage && <p className="security-note">{fileMessage}</p>}
        <button className="button primary" type="button">Создать обращение</button>
      </form>
      <p className="panel">Контакты: support@aurelia.example, +999 000 111 22 33</p>
    </PageFrame>
  );
}

function NewsPage() {
  const [filter, setFilter] = useState('Все');
  const categories = ['Все', ...Array.from(new Set(news.map((item) => item.category)))];
  const visible = filter === 'Все' ? news : news.filter((item) => item.category === filter);

  return (
    <PageFrame title="Новости" subtitle="Официальные сообщения ведомств Республики Аурелия.">
      <div className="tabs">
        {categories.map((item) => <button className={filter === item ? 'active' : ''} type="button" key={item} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="stack">
        {visible.map((item) => (
          <article className="panel" key={item.id}>
            <time>{item.publishedAt}</time>
            <h2><a href={`/news/${item.id}`}>{item.title}</a></h2>
            <p>{item.summary}</p>
            <p>{item.agency}</p>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

function NewsDetailPage({ id }: { id: string }) {
  const item = news.find((entry) => entry.id === id);
  if (!item) return <NotFoundPage />;
  return (
    <PageFrame title={item.title} subtitle={item.summary} breadcrumbs={[{ href: '/news', label: 'Новости' }]}>
      <article className="panel article">
        <p><strong>{item.agency}</strong> · {item.publishedAt}</p>
        <p>{item.body}</p>
        <div className="tag-row">{item.tags.map((tag) => <StatusBadge key={tag} label={tag} />)}</div>
      </article>
    </PageFrame>
  );
}

function PrivacyPage() {
  return (
    <PageFrame title="Политика конфиденциальности" subtitle="Как демо-портал обрабатывает и защищает данные.">
      <section className="panel article">
        <h2>Какие данные собираются</h2>
        <p>Только демонстрационные данные профиля, заявления, файлы-заглушки и журналы аудита.</p>
        <h2>Зачем они нужны</h2>
        <p>Для показа сценариев государственных услуг, авторизации, RBAC и Security Center.</p>
        <h2>Как защищаются</h2>
        <p>Применяются CSP, кодирование вывода, валидация ввода, rate limiting, CSRF-токены, безопасная политика файлов и журналирование.</p>
        <h2>Изменение и удаление</h2>
        <p>В реальной системе пользователь мог бы запросить экспорт, исправление или удаление данных через личный кабинет.</p>
      </section>
    </PageFrame>
  );
}

function AdminPage() {
  const { roles } = useAuth();
  if (!hasPermission(roles, 'admin:read')) return <ForbiddenPage />;
  return (
    <PageFrame title="Админ-панель" subtitle="Демо-раздел для статусов заявлений, RBAC и audit logs.">
      <DataTable title="Audit logs" headers={['Актор', 'Действие', 'Дата', 'Риск']} rows={auditLogs.map((item) => [item.actor, item.action, item.createdAt, item.risk])} />
    </PageFrame>
  );
}

function SecurityCenterPage() {
  return (
    <PageFrame title="Security Center" subtitle="Защитные модули аудита, анализа и рекомендаций.">
      <div className="card-grid">
        {securityModules.map((module) => (
          <article className="card" key={module.id}>
            <StatusBadge label={module.status} />
            <h2>{module.title}</h2>
            <p>{module.description}</p>
            <dl className="meta-list">
              <div><dt>Последний запуск</dt><dd>{module.lastRun}</dd></div>
              <div><dt>Проблем</dt><dd>{module.issues}</dd></div>
            </dl>
            <a className="button ghost" href={`/security-center/${module.id}`}>Открыть отчет</a>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

function SecurityModulePage({ id }: { id: string }) {
  const module = securityModules.find((item) => item.id === id);
  if (!module) return <NotFoundPage />;
  return (
    <PageFrame title={module.title} subtitle={module.description} breadcrumbs={[{ href: '/security-center', label: 'Security Center' }]}>
      <section className="panel">
        <h2>Проверки</h2>
        <div className="quick-links">{module.checks.map((check) => <span key={check}>{check}</span>)}</div>
      </section>
      <div className="stack">
        {module.findings.map((finding) => (
          <article className="panel" key={finding.id}>
            <StatusBadge label={finding.severity} severity={finding.severity} />
            <h2>{finding.title}</h2>
            <p>{finding.recommendation}</p>
          </article>
        ))}
      </div>
    </PageFrame>
  );
}

function ForbiddenPage() {
  return (
    <ErrorPage code="403" title="Доступ запрещен" text="У пользователя нет прав для просмотра раздела. Войдите в систему или пройдите верификацию." action="/login" actionText="Войти" />
  );
}

function NotFoundPage() {
  return <ErrorPage code="404" title="Страница не найдена" text="Адрес устарел или был введен с ошибкой." action="/" actionText="На главную" />;
}

function ErrorPage({ code, title, text, action, actionText }: { code: string; title: string; text: string; action: string; actionText: string }) {
  return (
    <section className="error-page">
      <p className="error-code">{code}</p>
      <h1>{title}</h1>
      <p>{text}</p>
      <div className="button-row">
        <a className="button primary" href={action}>{actionText}</a>
        <a className="button ghost" href="/services">Каталог услуг</a>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  return (
    <article className="card">
      <StatusBadge label={service.accessLevel} />
      <h2>{service.title}</h2>
      <p>{service.description}</p>
      <dl className="meta-list">
        <div><dt>Срок</dt><dd>{service.processingTime}</dd></div>
        <div><dt>Стоимость</dt><dd>{service.cost}</dd></div>
      </dl>
      <a className="button ghost" href={`/services/${service.id}`}>Подать заявление</a>
    </article>
  );
}

function PageFrame({ title, subtitle, breadcrumbs = [], children }: { title: string; subtitle: string; breadcrumbs?: Array<{ href: string; label: string }>; children: React.ReactNode }) {
  return (
    <div className="page-frame">
      {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
      <header className="page-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </header>
      {children}
    </div>
  );
}

function AuthShell({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="auth-layout">
      <div className="auth-copy">
        <p className="eyebrow">AureliaGov Secure Access</p>
        <h1>{title}</h1>
        <p>{note}</p>
      </div>
      <div className="auth-card">{children}</div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label>
      {label}
      {children}
      {error && <span className="field-error">{error}</span>}
    </label>
  );
}

function DataTable({ title, headers, rows }: { title: string; headers: string[]; rows: string[][] }) {
  return (
    <section className="table-panel">
      <h2>{title}</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join('|')}>{row.map((cell, index) => <td key={`${cell}-${index}`}>{cell}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
