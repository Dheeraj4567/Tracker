import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authAPI } from '../services/api';
import { Field } from '../components/ui/Primitives';
import { validateSignup } from '../utils/validation';

const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const update = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const nextErrors = validateSignup(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      const response = await authAPI.signup({ name: form.name.trim(), email: form.email, password: form.password });
      const { user, token } = response.data.data;
      setAuth(user, token);
      navigate('/', { replace: true });
    } catch (caught) {
      setError(caught.response?.data?.message || 'Signup failed. Try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
      <form className="auth-panel w-full max-w-xl p-7 sm:p-9" onSubmit={handleSubmit} noValidate>
        <p className="eyebrow">Start protocol</p>
        <h1 className="font-display mt-4 text-[clamp(2.5rem,6vw,3.8rem)] uppercase leading-[0.88]">Build your base</h1>
        <p className="mt-4 text-sm leading-relaxed text-mist">One account connects meals, workouts, weight trends, and goal analytics.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><Field id="name" label="Full name" required error={errors.name} value={form.name} onChange={update('name')} /></div>
          <div className="sm:col-span-2"><Field id="email" label="Email" type="email" autoComplete="email" required error={errors.email} value={form.email} onChange={update('email')} /></div>
          <Field id="password" label="Password" type="password" autoComplete="new-password" hint="Minimum 8 characters" required error={errors.password} value={form.password} onChange={update('password')} />
          <Field id="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" required error={errors.confirmPassword} value={form.confirmPassword} onChange={update('confirmPassword')} />
        </div>
        {error ? <p className="form-error mt-6" role="alert">{error}</p> : null}
        <button type="submit" className="btn-base btn-volt mt-8 w-full" disabled={loading}>{loading ? 'Creating account...' : 'Initialize profile'}</button>
        <p className="mt-7 text-center text-sm text-mist">
          Already training? <Link to="/login" className="font-semibold text-volt underline-offset-4 hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
