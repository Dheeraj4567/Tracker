import { useEffect, useState } from 'react';
import { mealAPI } from '../services/api';
import { useCollection } from '../hooks/useCollection';
import { Field, PageHeader, StatePanel } from '../components/ui/Primitives';

const mealTypes = ['breakfast', 'lunch', 'dinner', 'snack'];
const emptyForm = { meal_name: '', protein_g: '', calories: '', carbs_g: '', fat_g: '', meal_type: 'breakfast', date: '', notes: '' };

function Metric({ label, value }) {
  return (
    <article className="section-card">
      <p className="eyebrow">{label}</p>
      <p className="metric-value mt-3 text-white">{value}</p>
    </article>
  );
}

const Meals = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');
  const [actionError, setActionError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [summary, setSummary] = useState(null);
  const { data: meals, loading, error, reload } = useCollection(() => mealAPI.getMeals({ limit: 30 }));

  useEffect(() => {
    let active = true;
    mealAPI.getNutritionSummary().then((response) => { if (active) setSummary(response.data.data); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const totals = summary?.totals ?? {};

  const validate = () => {
    const nextErrors = {};
    if (!form.meal_name.trim()) nextErrors.meal_name = 'Meal name is required';
    if (!form.protein_g.trim() || Number.isNaN(Number(form.protein_g)) || Number(form.protein_g) < 0) nextErrors.protein_g = 'Enter 0 or more';
    if (!form.calories.trim() || Number.isNaN(Number(form.calories)) || Number(form.calories) < 0) nextErrors.calories = 'Enter 0 or more';
    ['carbs_g', 'fat_g'].forEach((field) => {
      if (form[field] !== '' && (Number.isNaN(Number(form[field])) || Number(form[field]) < 0)) nextErrors[field] = 'Enter 0 or more';
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const refresh = async () => {
    const [mealResponse, summaryResponse] = await Promise.all([mealAPI.getMeals({ limit: 30 }), mealAPI.getNutritionSummary()]);
    setSummary(summaryResponse.data.data);
    return mealResponse;
  };

  const submit = async (event) => {
    event.preventDefault();
    setActionError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      await mealAPI.log({
        meal_name: form.meal_name.trim(),
        protein_g: Number(form.protein_g),
        calories: Number(form.calories),
        carbs_g: form.carbs_g === '' ? undefined : Number(form.carbs_g),
        fat_g: form.fat_g === '' ? undefined : Number(form.fat_g),
        meal_type: form.meal_type,
        date: form.date || undefined,
        notes: form.notes.trim() || undefined,
      });
      setForm({ ...emptyForm, meal_type: form.meal_type });
      await refresh();
      await reload({ silent: true });
    } catch (caught) {
      setActionError(caught.response?.data?.message || 'Could not log this meal');
    } finally {
      setSubmitting(false);
    }
  };

  const searchIndianMeals = async () => {
    setSearching(true);
    setSearchMessage('');
    try {
      const response = await mealAPI.searchIndianMeals({ query: form.meal_name.trim(), limit: 5 });
      const match = response.data.data?.[0];
      if (!match) {
        setSearchMessage('No matching Indian dish found.');
        return;
      }
      setForm((current) => ({ ...current, meal_name: match.meal_name, protein_g: String(match.protein_g ?? ''), calories: String(match.calories ?? ''), carbs_g: String(match.carbs_g ?? ''), fat_g: String(match.fat_g ?? '') }));
      setSearchMessage(`Loaded ${match.meal_name}.`);
    } catch {
      setSearchMessage('Search is unavailable right now.');
    } finally {
      setSearching(false);
    }
  };

  const removeMeal = async (id) => {
    setDeletingId(id);
    setActionError(null);
    try {
      await mealAPI.delete(id);
      await refresh();
      await reload({ silent: true });
    } catch (caught) {
      setActionError(caught.response?.data?.message || 'Could not delete this meal');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Fuel log" title="Nutrition intake" description="Build meals manually or import Indian food macros, then track daily totals." />
      <div className="stagger mb-6 grid gap-4 sm:grid-cols-3">
        <Metric label="Calories" value={totals.calories ?? 0} />
        <Metric label="Protein" value={`${Number(totals.protein || 0).toFixed(1)}g`} />
        <Metric label="Meals" value={meals.length} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <section className="section-card">
          <h2 className="font-display text-2xl uppercase">Add meal</h2>
          <form className="mt-6 grid gap-4" onSubmit={submit} noValidate>
            <Field id="meal_name" label="Meal name" required error={errors.meal_name} value={form.meal_name} onChange={(event) => setForm((current) => ({ ...current, meal_name: event.target.value }))} />
            <button type="button" className="btn-base btn-outline" onClick={searchIndianMeals} disabled={searching || !form.meal_name.trim()}>{searching ? 'Searching...' : 'Find Indian macros'}</button>
            {searchMessage ? <p className="text-xs text-mist">{searchMessage}</p> : null}
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="protein_g" label="Protein g" inputMode="decimal" required error={errors.protein_g} value={form.protein_g} onChange={(event) => setForm((current) => ({ ...current, protein_g: event.target.value }))} />
              <Field id="calories" label="Calories" inputMode="numeric" required error={errors.calories} value={form.calories} onChange={(event) => setForm((current) => ({ ...current, calories: event.target.value }))} />
              <Field id="carbs_g" label="Carbs g" inputMode="decimal" hint="Optional" error={errors.carbs_g} value={form.carbs_g} onChange={(event) => setForm((current) => ({ ...current, carbs_g: event.target.value }))} />
              <Field id="fat_g" label="Fat g" inputMode="decimal" hint="Optional" error={errors.fat_g} value={form.fat_g} onChange={(event) => setForm((current) => ({ ...current, fat_g: event.target.value }))} />
              <Field id="meal-date" label="Date" type="date" value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
              <Field id="notes" label="Notes" value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
            </div>
            <div>
              <label className="field-label" htmlFor="meal_type">Meal type</label>
              <select id="meal_type" className="field" value={form.meal_type} onChange={(event) => setForm((current) => ({ ...current, meal_type: event.target.value }))}>{mealTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select>
            </div>
            {actionError ? <p className="form-error">{actionError}</p> : null}
            <button type="submit" className="btn-base btn-volt" disabled={submitting}>{submitting ? 'Logging...' : 'Log meal'}</button>
          </form>
        </section>
        <section className="min-w-0">
          <StatePanel loading={loading} error={error} onRetry={() => reload()} emptyLabel="No meals logged yet.">
            <div className="grid gap-3">
              {meals.map((meal, index) => (
                <article key={meal.id} className="data-row section-card flex min-w-0 items-center justify-between gap-4 !rounded-2xl" style={{ animationDelay: `${Math.min(index * 45, 360)}ms` }}>
                  <div className="min-w-0">
                    <p className="truncate text-lg font-semibold text-white">{meal.meal_name}</p>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-mist">{meal.meal_type || 'meal'} · {new Date(`${meal.date}T00:00:00`).toLocaleDateString()}</p>
                  </div>
                  <p className="shrink-0 font-mono text-sm text-volt">{Number(meal.protein_g).toFixed(0)}g · {meal.calories} kcal</p>
                  <button type="button" className="icon-action danger-action shrink-0" onClick={() => removeMeal(meal.id)} disabled={deletingId === meal.id} aria-label={`Delete ${meal.meal_name}`}>×</button>
                </article>
              ))}
            </div>
          </StatePanel>
        </section>
      </div>
    </>
  );
};

export default Meals;
