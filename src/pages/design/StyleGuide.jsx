// Screen 11: Style guide - colours, type and components used on every screen.
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import logo from '../../assets/logo.png';

const colors = [
  { name: 'Primary', hex: '#1D4ED8', cls: 'bg-primary' },
  { name: 'Navy (sidebar)', hex: '#0B1E4A', cls: 'bg-navy' },
  { name: 'Success', hex: '#15803D', cls: 'bg-green-700' },
  { name: 'Error', hex: '#B91C1C', cls: 'bg-red-700' },
  { name: 'Muted text', hex: '#475569', cls: 'bg-slate-600' },
  { name: 'Page background', hex: '#F5F7FB', cls: 'bg-page border border-slate-200' },
];

const label = 'text-[13px] font-semibold text-slate-600';

export default function StyleGuide() {
  return (
    <div className="flex min-h-screen flex-col gap-8 bg-white p-6 text-slate-900 md:p-12">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[30px] font-bold">STRIDE style guide</h1>
          <p className="text-[15px] text-slate-600">Colors, type and components used on every Module 1 screen.</p>
        </div>
        <div className="rounded-card bg-navy px-6 py-4">
          <img src={logo} alt="ALN STRIDE logo" className="block h-auto w-[220px]" />
        </div>
      </header>

      <section className="flex flex-col gap-3.5">
        <h2 className="text-lg font-bold">Colors</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {colors.map((c) => (
            <div key={c.name} className="flex flex-col gap-2">
              <div className={`h-[72px] rounded-xl ${c.cls}`} />
              <div className="text-sm font-semibold">{c.name}</div>
              <div className="text-[13px] text-slate-600">{c.hex}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3.5">
        <h2 className="text-lg font-bold">Typography (Inter)</h2>
        <div className="flex flex-wrap items-baseline gap-x-10 gap-y-3">
          <div className="text-[30px] font-bold">Heading 30 / Bold</div>
          <div className="text-lg font-bold">Section 18 / Bold</div>
          <div className="text-base">Body 16 / Regular</div>
          <div className="text-sm font-semibold">Label 14 / Semibold</div>
          <div className="text-[13px] text-slate-600">Helper 13 / Regular</div>
        </div>
      </section>

      <section className="flex flex-col gap-3.5">
        <h2 className="text-lg font-bold">Components</h2>
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <div className={label}>Buttons</div>
            <div className="flex flex-wrap gap-3">
              <Button className="px-6">Primary</Button>
              <Button variant="secondary" className="px-6">Secondary</Button>
              <Button disabled className="px-6" variant="primary">Disabled</Button>
            </div>
            <div className={`${label} mt-2`}>Badges</div>
            <div className="flex flex-wrap gap-2.5">
              <Badge>Role</Badge>
              <Badge variant="active">Active</Badge>
              <Badge variant="inactive">Inactive</Badge>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className={label}>Input: normal</div>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">User ID</span>
              <div className="box-border flex min-h-12 items-center rounded-field border border-slate-400 px-3.5 text-base text-slate-600">T-0012</div>
            </div>
            <div className={`${label} mt-2`}>Input: error</div>
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold">Confirm password</span>
              <div className="box-border flex min-h-12 items-center rounded-field border-2 border-red-700 px-3.5 text-base text-slate-600">••••••</div>
              <span className="text-[13px] font-semibold text-red-700">Passwords do not match.</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className={label}>Alerts</div>
            <div className="rounded-field border border-green-300 bg-green-100 px-3.5 py-3 text-sm font-semibold text-green-800">Success: changes were saved.</div>
            <div className="rounded-field border border-red-300 bg-red-100 px-3.5 py-3 text-sm font-semibold text-red-800">Error: incorrect user ID or password.</div>
            <div className={`${label} mt-2`}>Sidebar item</div>
            <div className="flex flex-col gap-1 rounded-field bg-navy p-2">
              <span className="rounded-lg bg-primary px-3 py-2.5 text-[15px] font-semibold text-white">Active item</span>
              <span className="px-3 py-2.5 text-[15px] text-slate-200">Normal item</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
