import { Link } from 'react-router-dom';

export default function RouteFallback() {
  return (
    <main className="route-fallback">
      <div className="route-fallback-card">
        <p className="route-fallback-kicker">404</p>
        <h1>Route not found</h1>
        <p>This training view does not exist. Return to your dashboard to continue.</p>
        <Link to="/" className="route-fallback-action">Return to dashboard</Link>
      </div>
    </main>
  );
}
