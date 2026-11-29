// Screen 10: Role-based access - the sidebar menu of each role side by side (documentation screen).
import { LATER_MODULES, ROLES } from '../../data/mockData';
import logo from '../../assets/logo.png';

const menus = {
  Admin: ['Dashboard', 'Users', 'Register Student', 'My Profile', 'Change Password'],
  Teacher: ['Dashboard', 'My Profile', 'Change Password'],
  Student: ['Dashboard', 'My Profile', 'Change Password'],
  Parent: ['Dashboard', 'My Profile', 'Change Password'],
};

export default function RoleAccess() {
  return (
    <div className="flex min-h-screen flex-col gap-7 bg-page p-6 text-slate-900 md:p-10">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex max-w-[760px] flex-col gap-1.5">
          <h1 className="text-[28px] font-bold">Role-based access</h1>
          <p className="text-[15px] leading-[1.6] text-slate-600">
            After login, each user sees only the menu for their role. Items marked "Later module" are filled in by Modules 2 to 6.
          </p>
        </div>
        <div className="rounded-card bg-navy px-6 py-4">
          <img src={logo} alt="ALN STRIDE logo" className="block h-auto w-[220px]" />
        </div>
      </header>

      <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ROLES.map((role) => (
          <section key={role} className="flex flex-col gap-3.5 rounded-card bg-navy px-4 py-5">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-primary px-3 py-1 text-[13px] font-bold text-white">{role}</span>
            </div>
            <ul className="flex flex-col gap-1">
              {menus[role].map((item, i) => (
                <li key={item} className={`px-3 py-2.5 text-[15px] ${i === 0 ? 'rounded-lg bg-primary font-semibold text-white' : 'text-slate-200'}`}>
                  {item}
                </li>
              ))}
              <li className="mt-1.5 border-t border-navy-line px-3 py-2.5 text-sm text-slate-300">
                {LATER_MODULES[role]} <em className="text-xs not-italic opacity-90">(Later module)</em>
              </li>
              <li className="mt-1.5 rounded-lg border border-navy-edge px-3 py-2.5 text-[15px] text-white">Logout</li>
            </ul>
          </section>
        ))}
      </div>

      <p className="max-w-[760px] text-sm leading-[1.6] text-slate-600">
        Only the Admin sees Users and Register Student (R1.1, R1.2, R1.3). Every role can open My Profile, Change Password and Logout (R1.6, R1.8, R1.9).
      </p>
    </div>
  );
}
