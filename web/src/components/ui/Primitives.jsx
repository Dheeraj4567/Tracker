export function PageHeader({ eyebrow, title, description, action }) {
  return (
    <header className="mb-10">
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="page-heading max-w-4xl text-bone">{title}</h1>
          {description ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">{description}</p> : null}
        </div>
        {action}
      </div>
    </header>
  );
}

export function StatePanel({ loading, error, onRetry, children, emptyLabel = 'Nothing here yet.' }) {
  if (loading) {
    return (
      <div className="grid gap-3" aria-live="polite" aria-busy="true">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="skeleton-row" style={{ animationDelay: `${index * 80}ms` }} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-flare/30 bg-flare/10 p-5" role="alert">
        <p className="font-display text-lg uppercase text-bone">Connection failed</p>
        <p className="mt-2 text-sm text-mist">{error}</p>
        {onRetry ? <button type="button" onClick={onRetry} className="btn-base btn-outline mt-4">Try again</button> : null}
      </div>
    );
  }

  if (!children || (Array.isArray(children) && children.length === 0)) {
    return (
      <div className="rounded-2xl border border-line bg-white/[0.03] p-8 text-center">
        <p className="text-mist">{emptyLabel}</p>
      </div>
    );
  }

  return children;
}

export function MetricCard({ label, value, unit, target, progress }) {
  return (
    <article className="section-card min-w-0">
      <p className="eyebrow">{label}</p>
      <p className="metric-value mt-4 text-white">
        {value}
        {unit ? <span className="ml-1 text-lg text-mist">{unit}</span> : null}
      </p>
      {target != null ? <p className="mt-2 text-sm text-mist">Target {target}{unit}</p> : null}
      {progress != null ? (
        <div className="progress-track mt-4">
          <div className="progress-fill" style={{ width: `${Math.max(Math.min(progress, 100), 0)}%` }} />
        </div>
      ) : null}
    </article>
  );
}

export function Field({ id, label, error, hint, ...props }) {
  return (
    <div>
      <label className="field-label" htmlFor={id}>{label}</label>
      <input id={id} aria-invalid={Boolean(error)} aria-describedby={`${id}-message`} className={`field${error ? ' field-error' : ''}`} {...props} />
      <span id={`${id}-message`} className="mt-1 block min-h-5 text-xs text-mist">{error || hint || ''}</span>
    </div>
  );
}
