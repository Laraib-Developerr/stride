// The frame around every logged-in page: navy sidebar (left) + page content (right).
// On phones the sidebar hides behind a menu button.
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { DASHBOARD_PATH } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

// Menu per role (see the "Role-based access" screen). Only Admin gets Users + Register Student.
function menuFor(role) {
  const items = [{ to: DASHBOARD_PATH[role], label: 'Dashboard' }];
  if (role === 'Admin') {
    items.push({ to: '/admin/users', label: 'Users' }, { to: '/admin/register-student', label: 'Register Student' });
  }
  items.push({ to: '/profile', label: 'My Profile' }, { to: '/change-password', label: 'Change Password' });
  return items;
}

const linkBase = 'flex min-h-11 items-center rounded-lg px-3 text-[15px] transition-colors';

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-page text-slate-900 md:flex">
      {/* Phone top bar */}
      <div className="flex items-center justify-between bg-navy px-4 py-3 md:hidden">
        <img src={logo} alt="ALN STRIDE logo" className="h-8 w-auto" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex size-11 items-center justify-center rounded-lg text-white hover:bg-white/10"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/50 md:hidden" onClick={() => setOpen(false)} aria-hidden="true" />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 flex-col gap-6 bg-navy px-4 py-6 text-slate-200 transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-1">
          <img src={logo} alt="ALN STRIDE logo" className="block h-auto w-full max-w-[200px]" />
        </div>
        <nav aria-label="Main" className="flex flex-col gap-1">
          {menuFor(user.role).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `${linkBase} ${isActive ? 'bg-primary font-semibold text-white' : 'hover:bg-white/10'}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          className={`${linkBase} mt-auto cursor-pointer border border-navy-edge text-left text-white hover:bg-white/10`}
        >
          Logout
        </button>
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-6 p-5 md:p-8">{children}</main>
    </div>
  );
}

// Page title block used at the top of every page
export function PageHeader({ title, subtitle, back, children }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-col gap-1">
        {back}
        <h1 className="text-[28px] font-bold">{title}</h1>
        {subtitle && <p className="text-[15px] text-slate-600">{subtitle}</p>}
      </div>
      {children}
    </header>
  );
}
