import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI, googleFitAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { Field, PageHeader, StatePanel } from '../components/ui/Primitives';

const Settings = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    authAPI.getMe()
      .then((response) => { if (active) setProfile(response.data.data.user); })
      .catch((caught) => { if (active) setError(caught.response?.data?.message || 'Profile unavailable'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const savePreferences = async (event) => {
    event.preventDefault();
    setMessage('');
    setError(null);
    setSaving(true);
    try {
      await authAPI.getMe();
      setMessage('Your current profile is verified and synchronized.');
    } catch (caught) {
      setError(caught.response?.data?.message || 'Could not verify your profile');
    } finally {
      setSaving(false);
    }
  };

  const syncGoogleFit = async () => {
    setSyncing(true);
    setMessage('');
    setError(null);
    try {
      const response = await googleFitAPI.sync();
      setMessage(response.data.message || 'Google Fit synchronization complete.');
    } catch (caught) {
      setError(caught.response?.data?.message || 'Google Fit is not connected or synchronization failed');
    } finally {
      setSyncing(false);
    }
  };

  const signOutEverywhere = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <PageHeader eyebrow="Account control" title="Settings" description="Verify identity details, connect external activity data, and manage this device's session." />
      <StatePanel loading={loading} error={error}>
        <div className="stagger grid gap-6 xl:grid-cols-2">
          <section className="section-card">
            <h2 className="font-display text-2xl uppercase">Identity</h2>
            <form className="mt-6 grid gap-4" onSubmit={savePreferences}>
              <Field id="name" label="Name" value={profile?.name ?? user?.name ?? ''} readOnly />
              <Field id="email" label="Email" type="email" value={profile?.email ?? user?.email ?? ''} readOnly />
              <Field id="phone" label="Phone" value={profile?.phone ?? 'Not provided'} readOnly />
              {message ? <p className="text-sm text-volt">{message}</p> : null}
              <button type="submit" className="btn-base btn-volt" disabled={saving}>{saving ? 'Verifying...' : 'Refresh profile'}</button>
            </form>
          </section>
          <section className="section-card flex flex-col">
            <h2 className="font-display text-2xl uppercase">Integrations</h2>
            <p className="mt-3 text-sm leading-relaxed text-mist">Import daily step data when Google Fit credentials are configured on the API.</p>
            <button type="button" className="btn-base btn-outline mt-6 w-full" onClick={syncGoogleFit} disabled={syncing}>{syncing ? 'Synchronizing...' : 'Sync Google Fit'}</button>
            <Link to="/weight" className="btn-base btn-outline mt-auto pt-0 w-full mt-4">Open weight ledger</Link>
            <button type="button" className="btn-base danger-action mt-4 w-full border border-flare/20 hover:bg-flare/10" onClick={signOutEverywhere}>Clear local session</button>
          </section>
        </div>
      </StatePanel>
    </>
  );
};

export default Settings;
