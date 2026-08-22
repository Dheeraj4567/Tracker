import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authAPI } from '../services/api';
import { Home, Scale, Utensils, Dumbbell, BarChart3, Settings, LogOut } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Dashboard' },
  { path: '/weight', icon: Scale, label: 'Weight' },
  { path: '/meals', icon: Utensils, label: 'Meals' },
  { path: '/workouts', icon: Dumbbell, label: 'Workouts' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

const Layout = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Local sign-out must always complete.
    }
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen text-bone">
      <aside className="sidebar-shell relative hidden w-[275px] shrink-0 flex-col p-6 lg:flex">
        <div className="relative z-10 flex h-full flex-col">
          <div>
            <p className="eyebrow">Performance OS</p>
            <h1 className="mt-3 font-display text-[clamp(1.8rem,4vw,2.4rem)] leading-[0.9] tracking-tight text-white">
              PULSE<span className="text-volt">/</span>FORGE
            </h1>
          </div>
          <p className="mt-5 border-l border-volt/50 pl-3 text-sm leading-relaxed text-mist">{user?.name ?? 'Athlete'}</p>
        </div>
        <nav className="relative z-10 mt-10 grid gap-1.5">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `nav-link group${isActive ? ' is-active' : ''}`}>
              <Icon className="relative z-10 h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-6" />
              <span className="relative z-10">{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sticky bottom-0 mt-auto pt-6">
          <button type="button" onClick={handleLogout} className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-flare/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-flare transition-colors hover:bg-flare/10">
            <LogOut className="h-[18px] w-[18px]" />
            Logout
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-7xl px-5 pb-24 pt-7 sm:px-8 lg:pt-12">
          <nav className="mobile-nav lg:hidden" aria-label="Primary">
            {navItems.map(({ path, icon: Icon, label }) => (
              <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `nav-link shrink-0 px-3${isActive ? ' is-active' : ''}`}>
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{label}</span>
              </NavLink>
            ))}
          </nav>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
