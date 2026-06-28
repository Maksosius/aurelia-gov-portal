import { useEffect, useState } from 'react';
import { useAuth } from '../features/auth/useAuth';

const navItems = [
  ['/', 'Главная'],
  ['/services', 'Услуги'],
  ['/applications', 'Заявления'],
  ['/notifications', 'Уведомления'],
  ['/security-center', 'Security Center'],
  ['/support', 'Поддержка'],
  ['/news', 'Новости']
] as const;

export function Layout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'light');
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile, logout } = useAuth();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>
      <header className="topbar">
        <div className="brand" aria-label="AureliaGov Portal">
          <span className="brand-mark" aria-hidden="true">AG</span>
          <span>
            <strong>AureliaGov</strong>
            <small>Республика Аурелия</small>
          </span>
        </div>
        <button className="icon-button mobile-only" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen}>
          ☰
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Главное меню">
          {navItems.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button" type="button" title="Сменить тему" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? '◐' : '☼'}
          </button>
          {profile ? (
            <>
              <a className="button ghost" href="/dashboard">Кабинет</a>
              <button className="button primary" type="button" onClick={logout}>Выход</button>
            </>
          ) : (
            <>
              <a className="button ghost" href="/login">Вход</a>
              <a className="button primary" href="/register">Регистрация</a>
            </>
          )}
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div>
          <strong>AureliaGov Portal</strong>
          <p>Учебный государственный портал без реальных персональных данных и внешних гос-API.</p>
        </div>
        <div className="footer-links">
          <a href="/privacy">Конфиденциальность</a>
          <a href="/403">403</a>
          <a href="/missing-page">404</a>
        </div>
      </footer>
    </div>
  );
}
