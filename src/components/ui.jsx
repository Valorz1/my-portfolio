export function Icon({ name, fill, className = '' }) {
  return <i className={`${fill ? 'ph-fill' : 'ph'} ph-${name} ${className}`.trim()} aria-hidden="true" />;
}

export function Tags({ label, items, className = 'mt-4' }) {
  return (
    <ul className={`${className} flex flex-wrap gap-2`} aria-label={label}>
      {items.map((item) => (
        <li key={item} className="rounded-md bg-surface-2 px-2 py-0.5 caption-4 text-muted">{item}</li>
      ))}
    </ul>
  );
}

export function SkillCard({ icon, title, children }) {
  return (
    <li data-reveal className="skill rounded-2xl border border-line bg-surface p-6">
      <span className="icon-box grid h-12 w-12 place-items-center rounded-xl bg-surface-2 text-ruby"><Icon name={icon} className="text-2xl" /></span>
      <h3 className="mt-4 title-2">{title}</h3>
      <p className="mt-2 body-6 text-muted">{children}</p>
    </li>
  );
}

export function Certificate({ name, issuer }) {
  return (
    <li className="flex items-start gap-3 py-3">
      <Icon name="certificate" className="mt-0.5 shrink-0 text-lg text-ruby" />
      <div>
        <p className="title-4">{name}</p>
        <p className="mt-1 caption-5 text-subtle">{issuer}</p>
      </div>
    </li>
  );
}

export function Question({ q, children }) {
  return (
    <details>
      <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-lg py-4 title-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby">{q}<Icon name="plus" className="faq-icon text-lg text-muted" /></summary>
      <p className="pb-4 body-3 text-muted">{children}</p>
    </details>
  );
}
