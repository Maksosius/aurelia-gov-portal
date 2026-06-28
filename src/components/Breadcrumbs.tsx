export function Breadcrumbs({ items }: { items: Array<{ href: string; label: string }> }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <a href="/">Главная</a>
      {items.map((item) => (
        <span key={item.href}>
          <span aria-hidden="true">/</span>
          <a href={item.href}>{item.label}</a>
        </span>
      ))}
    </nav>
  );
}
