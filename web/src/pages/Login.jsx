import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authAPI } from '../services/api';
import { Field } from '../components/ui/Primitives';
import { validateLogin } from '../utils/validation';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const nextErrors = validateLogin({ email, password });
    setFieldErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      const response = await authAPI.login({ email, password });
      const { user, token } = response.data.data;
      setAuth(user, token);
      navigate('/', { replace: true });
    } catch (caught) {
      setError(caught.response?.data?.message || 'Login failed. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[minmax(0,1fr)_520px]">
      <section className="relative hidden overflow-hidden p-12 lg:flex lg:flex-col">
        <p className="eyebrow">Pulse / Forge</p>
        <h1 className="page-heading mt-6 max-w-3xl">Own every rep</h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">A precision training console for nutrition, body composition, and daily movement.</p>
        <div className="stagger mt-auto grid gap-4 sm:grid-cols-2">
          {['Nutrition telemetry', 'Training load', 'Body trends', 'Goal tracking'].map((item) => (
            <article key={item} className="section-card !rounded-2xl">
              <p className="text-lg font-semibold">{item}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="flex items-center justify-center px-5 py-10 sm:px-10">
        <form className="auth-panel w-full max-w-md p-7 sm:p-9" onSubmit={handleSubmit} noValidate>
          <p className="eyebrow">Welcome back</p>
          <h2 className="font-display mt-4 text-4xl uppercase leading-none">Sign in</h2>
          <p className="mt-3 text-sm text-mist">Enter your credentials to open your performance dashboard.</p>
          <div className="mt-8 grid gap-5">
            <Field id="email" label="Email" type="email" autoComplete="email" placeholder="athlete@example.com" error={fieldErrors.email} value={email} onChange={(event) => setEmail(event.target.value)} />
            <Field id="password" label="Password" type="password" autoComplete="current-password" error={fieldErrors.password} value={password} onChange={(event) => setPassword(event.target.value)} />
          </div>
          {error ? <p className="form-error mt-6" role="alert">{error}</p> : null}
          <button type="submit" className="btn-base btn-volt mt-8 w-full" disabled={loading}>{loading ? 'Signing in...' : 'Enter console'}</button>
          <p className="mt-7 text-center text-sm text-mist">
            No account? <Link to="/signup" className="font-semibold text-volt underline-offset-4 hover:underline">Create one</Link>
          </p>
        </form>
      </section>
    </div>
  );
};

export default Login;
