import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { analyticsAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { MetricCard, PageHeader, StatePanel } from '../components/ui/Primitives';

const Dashboard = () => {
  const user = useAuthStore((state) => state.user);
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const response = await analyticsAPI.getDashboard();
      setDashboard(response.data.data);
    } catch (caught) {
      setError(caught.response?.data?.message || caught.message || 'Unable to load today’s summary');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const today = dashboard?.today ?? {};
  const goals = dashboard?.goals ?? {};
  const progress = dashboard?.progress ?? {};

  return (
    <>
      <PageHeader
        eyebrow={`Session ${new Date().toLocaleDateString()}`}
        title={`${user?.name?.split(' ')[0] ?? 'Train'}, recover, repeat`}
        description="A live read of movement, nutrition, and workload connected to your logged training day."
        action={<Link to="/workouts" className="btn-base btn-volt">Log workout</Link>}
      />
      <StatePanel loading={loading} error={error} onRetry={load}>
        <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard label="Steps" value={today.steps ?? 0} target={goals.stepsTarget} progress={Number(progress.steps)} />
          <MetricCard label="Protein" value={Number(today.protein || 0).toFixed(1)} unit="g" target={goals.proteinTarget} progress={Number(progress.protein)} />
          <MetricCard label="Calories" value={today.calories ?? 0} target={goals.calorieTarget} progress={Number(progress.calories)} />
          <MetricCard label="Burned" value={today.caloriesBurned ?? 0} unit="kcal" />
          <MetricCard label="Active time" value={today.workoutTime ?? 0} unit="min" />
          <MetricCard label="Weight" value={today.weight ?? '—'} unit={today.weight ? 'kg' : ''} target={goals.targetWeight} />
        </div>
      </StatePanel>
    </>
  );
};

export default Dashboard;
