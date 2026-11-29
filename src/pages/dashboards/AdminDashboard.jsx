// Screen 4: Admin dashboard
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLES } from '../../data/mockData';
import Badge from '../../components/ui/Badge';
import { PageHeader } from '../../components/layout/AppLayout';
import UserPill from './UserPill';

const actions = [
  { to: '/admin/users/new', title: 'Add a user', text: 'Create a teacher, student or parent account and assign a role.' },
  { to: '/admin/register-student', title: 'Register a student', text: 'Admit a student and link one or more parent accounts.' },
  { to: '/admin/users', title: 'Manage users', text: 'Search, edit, activate or deactivate existing accounts.' },
  { to: '/profile', title: 'My profile', text: 'Update your contact details.' },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  return (
    <div className="flex flex-col gap-7">
      <PageHeader title={`Welcome, ${user.name}`} subtitle="ILM Group of Colleges, Gujrat Campus">
        <UserPill user={user} />
      </PageHeader>

      <section className="flex flex-col gap-3.5">
        <h2 className="text-lg font-bold">Quick actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {actions.map((a) => (
            <Link key={a.to} to={a.to}
              className="flex flex-col gap-1.5 rounded-card border border-slate-200 bg-white p-[22px] text-slate-900 transition-shadow hover:shadow-md">
              <span className="text-[17px] font-semibold">{a.title}</span>
              <span className="text-sm leading-normal text-slate-600">{a.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2.5 rounded-card border border-slate-200 bg-white p-[22px]">
        <h2 className="text-lg font-bold">Roles in STRIDE</h2>
        <div className="flex flex-wrap gap-2.5">
          {ROLES.map((r) => (
            <Badge key={r} className="px-3.5 py-1.5 text-sm">{r}</Badge>
          ))}
        </div>
        <p className="text-sm leading-normal text-slate-600">Every user sees only the menus and actions permitted for their role.</p>
      </section>
    </div>
  );
}
