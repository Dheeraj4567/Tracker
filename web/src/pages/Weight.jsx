import { useMemo, useState } from 'react';
import { weightAPI } from '../services/api';
import { useCollection } from '../hooks/useCollection';
import { Field, PageHeader, StatePanel } from '../components/ui/Primitives';
import { validateWeight } from '../utils/validation';

const Weight = () => {
  const [form, setForm] = useState({ weight: '', date: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { data: logs, loading, error, reload } = useCollection(() => weightAPI.getLogs({ limit: 50 }));

  const trend = useMemo(() => (logs.length < 2 ? null : Number(logs[0].weight) - Number(logs.at(-1).weight)), [logs]);

  const validate = () => {
    const nextErrors = validateWeight(form);
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setActionError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      await weightAPI.log({ weight: Number(form.weight), date: form.date || undefined, notes: form.notes.trim() || undefined });
      setForm({ weight: '', date: '', notes: '' });
      await reload({ silent: true });
    } catch (caught) {
      setActionError(caught.response?.data?.message || 'Could not save this weigh-in');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setActionError(null);
    try {
      await weightAPI.delete(id);
      await reload({ silent: true });
    } catch (caught) {
      setActionError(caught.response?.data?.message || 'Could not delete this entry');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Body composition" title="Weight ledger" description="Log precise measurements, inspect direction of travel, and remove accidental entries." />
      <div className="grid gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <section className="section-card">
          <h2 className="font-display text-2xl uppercase">New entry</h2>
          <form className="mt-6 grid gap-4" onSubmit={handleSubmit} noValidate>
            <Field id="weight" label="Weight (kg)" inputMode="decimal" required placeholder="72.5" error={errors.weight} value={form.weight} onChange={(event) => setForm((current) => ({ ...current, weight: event.target.value }))} />
            <Field id="date" label="Date" type="date" max={new Date().toISOString().slice(0, 10)} error={errors.date} value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
            <Field id="notes" label="Notes" placeholder="Morning, post-travel, etc." value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
            {actionError ? <p className="form-error">{actionError}</p> : null}
            <button type="submit" className="btn-base btn-volt mt-2 w-full" disabled={submitting}>{submitting ? 'Saving...' : 'Save weigh-in'}</button>
          </form>
        </section>
        <section className="min-w-0">
          <StatePanel loading={loading} error={error || actionError} onRetry={() => reload()}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow">{logs.length} entries</p>
              <p className="font-mono text-sm text-volt">{trend == null ? 'Not enough data' : `${trend > 0 ? '+' : ''}${trend.toFixed(2)} kg overall`}</p>
            </div>
            <div className="table-grid px-1 pb-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
              <span>Date</span><span>Weight</span><span>Change</span><span>Notes</span><span>Action</span>
            </div>
            <div className="grid gap-2">
              {logs.map((entry, index) => {
                const previous = logs[index + 1];
                const change = previous ? Number(entry.weight) - Number(previous.weight) : null;
                return (
                  <article key={entry.id} className="data-row section-card table-grid !rounded-2xl" style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}>
                    <span className="truncate">{new Date(`${entry.date}T00:00:00`).toLocaleDateString()}</span>
                    <strong>{Number(entry.weight).toFixed(1)} kg</strong>
                    <span className={change > 0 ? 'text-flare' : change < 0 ? 'text-volt' : 'text-mist'}>{change == null ? '—' : `${change > 0 ? '+' : ''}${change.toFixed(2)}`}</span>
                    <span className="truncate text-mist">{entry.notes || '—'}</span>
                    <button type="button" className="icon-action danger-action" onClick={() => handleDelete(entry.id)} disabled={deletingId === entry.id} aria-label={`Delete weight entry for ${entry.date}`}>×</button>
                  </article>
                );
              })}
            </div>
          </StatePanel>
        </section>
      </div>
    </>
  );
};

export default Weight;
