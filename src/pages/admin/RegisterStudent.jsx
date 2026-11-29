// Screen 7: Register student + link parents
// Registering creates a Student account (User ID = "S-" + admission number) and saves
// which Parent accounts belong to the student. A Parent later sees ONLY these children.
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../../context/UsersContext';
import { CLASSES, SECTIONS } from '../../data/mockData';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import { Field, Input, Select } from '../../components/ui/FormControls';
import { PageHeader } from '../../components/layout/AppLayout';

// Random temporary password such as "Stride4821" (meets the 8 chars + uppercase + number rule)
const makeTempPassword = () => `Stride${Math.floor(1000 + Math.random() * 9000)}`;

export default function RegisterStudent() {
  const { users, registerStudent } = useUsers();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', admissionNo: '', className: '', section: '', admissionDate: '' });
  const [linked, setLinked] = useState(['P-1187']); // the design starts with one parent linked
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const parents = useMemo(() => users.filter((u) => u.role === 'Parent' && u.status === 'Active'), [users]);
  const linkedParents = parents.filter((p) => linked.includes(p.id));
  const available = parents.filter((p) => {
    if (linked.includes(p.id)) return false;
    const q = search.trim().toLowerCase();
    return !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.replace(/\s/g, '').includes(q.replace(/\s/g, ''));
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const fe = {};
    if (!form.name.trim()) fe.name = 'Full name is required.';
    if (!form.admissionNo.trim()) fe.admissionNo = 'Admission number is required.';
    else if (!/^\d+$/.test(form.admissionNo.trim())) fe.admissionNo = 'Use digits only, e.g. 2301.';
    if (!form.className) fe.className = 'Select a class.';
    if (!form.section) fe.section = 'Select a section.';
    if (!form.admissionDate) fe.admissionDate = 'Select the date of admission.';
    setFieldErrors(fe);
    setError('');
    if (Object.keys(fe).length) return;
    if (linked.length === 0) return setError('Link at least one parent account before registering the student.');

    const tempPassword = makeTempPassword();
    const res = registerStudent({ ...form, parentIds: linked, password: tempPassword });
    if (!res.ok) return setFieldErrors({ admissionNo: res.error });

    navigate('/admin/users', {
      state: { notice: `${res.student.name} was registered. User ID: ${res.student.id}, temporary password: ${tempPassword}. Note it down; it is shown only once.` },
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <PageHeader title="Register student" subtitle="Admit a student and link the student to one or more parent accounts." />
      <Alert type="error">{error}</Alert>

      <div className="flex flex-wrap items-start gap-6">
        <section className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px] rounded-card border border-slate-200 bg-white p-7">
          <h2 className="text-lg font-bold">Student details</h2>
          <Field id="sn" label="Full name" error={fieldErrors.name}>
            <Input id="sn" type="text" placeholder="Student's full name" value={form.name} onChange={set('name')} error={fieldErrors.name} />
          </Field>
          <Field id="an" label="Admission number" error={fieldErrors.admissionNo}>
            <Input id="an" type="text" inputMode="numeric" placeholder="e.g. 2301" value={form.admissionNo} onChange={set('admissionNo')} error={fieldErrors.admissionNo} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field id="cl" label="Class" error={fieldErrors.className}>
              <Select id="cl" value={form.className} onChange={set('className')}>
                <option value="">Select class</option>
                {CLASSES.map((c) => <option key={c}>{c}</option>)}
              </Select>
            </Field>
            <Field id="sc" label="Section" error={fieldErrors.section}>
              <Select id="sc" value={form.section} onChange={set('section')}>
                <option value="">Select section</option>
                {SECTIONS.map((s) => <option key={s}>{s}</option>)}
              </Select>
            </Field>
          </div>
          <Field id="ad" label="Date of admission" error={fieldErrors.admissionDate}>
            <Input id="ad" type="date" value={form.admissionDate} onChange={set('admissionDate')} error={fieldErrors.admissionDate} />
          </Field>
        </section>

        <section className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px] rounded-card border border-slate-200 bg-white p-7">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-bold">Linked parents</h2>
            <p className="text-sm text-slate-600">At least one parent account is needed.</p>
          </div>

          <div className="flex flex-col gap-2.5">
            {linkedParents.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-field border border-blue-200 bg-blue-50 py-2 pl-4 pr-2">
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold">{p.name}</span>
                  <span className="text-[13px] text-slate-600">{p.id} · {p.relation || 'Parent'}</span>
                </div>
                <Button variant="ghost" size="sm" aria-label={`Remove ${p.name}`} className="rounded-none px-3.5 text-red-700"
                  onClick={() => setLinked(linked.filter((id) => id !== p.id))}>
                  Remove
                </Button>
              </div>
            ))}
            {linkedParents.length === 0 && (
              <div className="rounded-field border border-dashed border-slate-400 p-4 text-center text-sm text-slate-600">No parent linked yet.</div>
            )}
          </div>

          <Field id="ps" label="Find an existing parent">
            <Input id="ps" type="search" placeholder="Search by name, user ID or phone" value={search} onChange={(e) => setSearch(e.target.value)} />
          </Field>

          <div className="flex flex-col gap-2">
            {available.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-3 rounded-field border border-slate-200 py-2 pl-4 pr-2">
                <div className="flex flex-col">
                  <span className="text-[15px] font-semibold">{p.name}</span>
                  <span className="text-[13px] text-slate-600">{p.id} · {p.phone}</span>
                </div>
                <Button variant="outline" size="sm" aria-label={`Link ${p.name}`} className="px-4" onClick={() => setLinked([...linked, p.id])}>
                  Link
                </Button>
              </div>
            ))}
            {available.length === 0 && <p className="text-sm text-slate-600">No other parent accounts found.</p>}
          </div>

          <Button to="/admin/users/new" variant="secondary" size="md" className="w-full">+ Create new parent account</Button>
        </section>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit">Register student</Button>
        <Button to="/admin/dashboard" variant="secondary">Cancel</Button>
      </div>
    </form>
  );
}
