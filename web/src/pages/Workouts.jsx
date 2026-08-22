import { useState } from 'react';
import { workoutAPI } from '../services/api';
import { useCollection } from '../hooks/useCollection';
import { Field, PageHeader, StatePanel } from '../components/ui/Primitives';

const exerciseTypes = ['running', 'cycling', 'swimming', 'weight_training', 'yoga', 'hiit', 'other'];
const intensities = ['low', 'moderate', 'high', 'extreme'];
const emptyForm = { exercise_type: 'running', duration: '', intensity: 'moderate', date: '', notes: '' };

const Workouts = () => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [actionError, setActionError] = useState(null);
  const [estimate, setEstimate] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { data: workouts, loading, error, reload } = useCollection(() => workoutAPI.getWorkouts({ limit: 30 }));

  const validate = () => {
    const nextErrors = {};
    const duration = Number(form.duration);
    if (!form.duration.trim() || Number.isNaN(duration) || duration < 1) nextErrors.duration = 'Enter at least 1 minute';
    else if (duration > 600) nextErrors.duration = 'Keep sessions under 600 minutes';
    if (form.date && new Date(`${form.date}T00:00:00`) > new Date()) nextErrors.date = 'Date cannot be in the future';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    setActionError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      await workoutAPI.log({
        exercise_type: form.exercise_type,
        duration: Number(form.duration),
        intensity: form.intensity,
        date: form.date || undefined,
        notes: form.notes.trim() || undefined,
      });
      setForm({ ...emptyForm, exercise_type: form.exercise_type, intensity: form.intensity });
      await reload({ silent: true });
    } catch (caught) {
      setActionError(caught.response?.data?.message || 'Could not log this workout');
    } finally {
      setSubmitting(false);
    }
  };

  const calculateEstimate = async () => {
    setActionError(null);
    if (Number.isNaN(Number(form.duration)) || Number(form.duration) <= 0) {
      setEstimate(null);
      return;
    }
    try {
      const response = await workoutAPI.calculateCalories({
        exercise_type: form.exercise_type,
        duration: Number(form.duration),
        weight: 70,
        intensity: form.intensity,
      });
      setEstimate(response.data.data.calories_burned);
    } catch {
      setActionError('Calorie estimate is unavailable.');
    }
  };

  const removeWorkout = async (id) => {
    setDeletingId(id);
    setActionError(null);
    try {
      await workoutAPI.delete(id);
      await reload({ silent: true });
    } catch (caught) {
      setActionError(caught.response?.data?.message || 'Could not delete this workout');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Training load" title="Workout forge" description="Log sessions, preview energy expenditure, and keep a compact training history." />
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <section className="section-card">
          <h2 className="font-display text-2xl uppercase">New session</h2>
          <form className="mt-6 grid gap-4" onSubmit={submit} noValidate>
            <div>
              <label className="field-label" htmlFor="exercise_type">Exercise</label>
              <select id="exercise_type" className="field" value={form.exercise_type} onChange={(event) => setForm((current) => ({ ...current, exercise_type: event.target.value }))}>
                {exerciseTypes.map((type) => <option key={type} value={type}>{type.replace('_', ' ')}</option>)}
              </select>
            </div>
            <Field id="duration" label="Duration (minutes)" inputMode="numeric" required error={errors.duration} value={form.duration} onChange={(event) => setForm((current) => ({ ...current, duration: event.target.value }))} />
            <div>
              <label className="field-label" htmlFor="intensity">Intensity</label>
              <select id="intensity" className="field" value={form.intensity} onChange={(event) => setForm((current) => ({ ...current, intensity: event.target.value }))}>
                {intensities.map((level) => <option key={level} value={level}>{level}</option>)}
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="workout-date" label="Date" type="date" max={new Date().toISOString().slice(0, 10)} error={errors.date} value={form.date} onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))} />
              <Field id="workout-notes" label="Notes" value={form.notes} onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))} />
            </div>
            <button type="button" className="btn-base btn-outline" onClick={calculateEstimate} disabled={!form.duration}>Preview calories</button>
            {estimate != null ? <p className="font-mono text-sm text-volt">Estimated burn: {estimate} kcal</p> : null}
            {actionError ? <p className="form-error">{actionError}</p> : null}
            <button type="submit" className="btn-base btn-volt" disabled={submitting}>{submitting ? 'Saving...' : 'Save session'}</button>
          </form>
        </section>
        <section className="min-w-0">
          <StatePanel loading={loading} error={error} onRetry={() => reload()} emptyLabel="No workouts logged yet.">
            <div className="table-grid px-1 pb-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-mist">
              <span>Session</span><span>Duration</span><span>Burn</span><span>Date</span><span>Action</span>
            </div>
            <div className="grid gap-2">
              {workouts.map((workout, index) => (
                <article key={workout.id} className="data-row section-card table-grid !rounded-2xl" style={{ animationDelay: `${Math.min(index * 40, 320)}ms` }}>
                  <span className="truncate capitalize">{workout.exercise_type}{workout.intensity ? ` · ${workout.intensity}` : ''}</span>
                  <strong>{workout.duration} min</strong>
                  <span className="text-volt">{workout.calories_burned} kcal</span>
                  <span>{new Date(`${workout.date}T00:00:00`).toLocaleDateString()}</span>
                  <button type="button" className="icon-action danger-action" onClick={() => removeWorkout(workout.id)} disabled={deletingId === workout.id} aria-label={`Delete ${workout.exercise_type} session`}>×</button>
                </article>
              ))}
            </div>
          </StatePanel>
        </section>
      </div>
    </>
  );
};

export default Workouts;
