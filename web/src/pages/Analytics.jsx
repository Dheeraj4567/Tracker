import { useCallback, useEffect, useState } from 'react';
import { analyticsAPI } from '../services/api';
import { MetricCard, PageHeader, StatePanel } from '../components/ui/Primitives';

const Analytics = () => {
  const [range, setRange] = useState('weekly');
  const [analytics, setAnalytics] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const [trendResponse, progressResponse] = await Promise.all([
        range === 'weekly' ? analyticsAPI.getWeekly() : analyticsAPI.getMonthly(),
        analyticsAPI.getProgress(),
      ]);
      setAnalytics(trendResponse.data.data);
      setProgress(progressResponse.data.data);
    } catch (caught) {
      setError(caught.response?.data?.message || caught.message || 'Analytics could not load');
    } finally {
      setLoading(false);
    }
  }, [range]);

  useEffect(() => { load(); }, [load]);

  const entries = Object.entries(analytics ?? {}).map(([date, values]) => ({ date, ...values }));
  const totalSteps = entries.reduce((sum, entry) => sum + Number(entry.steps || 0), 0);
  const totalProtein = entries.reduce((sum, entry) => sum + Number(entry.protein || 0), 0);
  const totalBurn = entries.reduce((sum, entry) => sum + Number(entry.caloriesBurned || 0), 0);
  const maxSteps = Math.max(...entries.map((entry) => Number(entry.steps || 0)), 1);

  return (
    <>
      <PageHeader
        eyebrow="Performance intelligence"
        title="Trend engine"
        description="Compare weekly and monthly output with goal attainment and body-composition direction."
        action={
          <div role="tablist" aria-label="Analytics range" className="flex rounded-full border border-line p-1">
            {['weekly', 'monthly'].map((option) => (
              <button key={option} type="button" role="tab" aria-selected={range === option} onClick={() => setRange(option)} className={`btn-base min-h-9 px-5 text-xs uppercase tracking-[0.16em]${range === option ? ' btn-volt' : ' btn-outline border-transparent'}`}>{option}</button>
            ))}
          </div>
        }
      />
      <StatePanel loading={loading} error={error} onRetry={load}>
        <div className="stagger mb-6 grid gap-4 sm:grid-cols-3">
          <MetricCard label="Total steps" value={totalSteps.toLocaleString()} unit="" />
          <MetricCard label="Protein" value={totalProtein.toFixed(0)} unit="g" />
          <MetricCard label="Burned" value={totalBurn.toLocaleString()} unit="kcal" />
        </div>
        <section className="section-card mb-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-display text-2xl uppercase">Step volume</h2>
            <p className="eyebrow">{entries.length} days</p>
          </div>
          {entries.length ? (
            <div className="flex h-52 items-end gap-2 overflow-x-auto pb-2">
              {entries.map((entry, index) => (
                <div key={entry.date} className="group relative flex min-w-8 flex-1 flex-col items-center gap-2" title={`${entry.date}: ${entry.steps || 0} steps`}>
                  <div className="w-full rounded-t-md bg-gradient-to-t from-volt/25 to-volt transition-all group-hover:brightness-110" style={{ height: `${Math.max(Number(entry.steps || 0) / maxSteps * 100, 4)}%`, animationDelay: `${index * 35}ms` }} />
                  <span className="font-mono text-[0.58rem] text-mist">{new Date(`${entry.date}T00:00:00`).getDate()}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-mist">No daily stats recorded for this range.</p>
          )}
        </section>
        <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Current weight" value={progress?.weight?.current ?? '—'} unit={progress?.weight?.current ? 'kg' : ''} />
          <MetricCard label="Target weight" value={progress?.weight?.target ?? '—'} unit={progress?.weight?.target ? 'kg' : ''} />
          <MetricCard label="Overall change" value={`${Number(progress?.weight?.totalChange || 0) > 0 ? '+' : ''}${progress?.weight?.totalChange ?? 0}`} unit="kg" />
          <MetricCard label="7-day steps avg" value={progress?.steps?.avg7Days ?? 0} target={progress?.steps?.target} />
        </div>
      </StatePanel>
    </>
  );
};

export default Analytics;
