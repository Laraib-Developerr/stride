// ---------------------------------------------------------------------------
// MOCK DATA  -  this project has NO backend yet.
// Later, every list below is replaced by an API call (Node + Express + MySQL),
// and passwords are checked on the server with bcrypt, never in the browser.
// ---------------------------------------------------------------------------

export const ROLES = ['Admin', 'Teacher', 'Student', 'Parent'];

// Letter used in the generated User ID, e.g. T-0012, S-2301, P-1187
export const ROLE_PREFIX = { Admin: 'A', Teacher: 'T', Student: 'S', Parent: 'P' };

// Text shown under "Assign role" (from the design)
export const ROLE_ACCESS = {
  Admin: 'manage all user accounts, register students, assign roles and view every module.',
  Teacher: 'view the classes assigned to them and update their own profile and password.',
  Student: 'view their own records and update their own profile and password.',
  Parent: 'view the records of their linked children and update their own profile and password.',
};

// Menu entries that will be filled in by later modules (shown on the "Role-based access" screen)
export const LATER_MODULES = {
  Admin: 'Fees, Reports',
  Teacher: 'My Classes, Attendance',
  Student: 'My Attendance, Results',
  Parent: 'My Children, Fee Status',
};

export const CLASSES = ['1st Year', '2nd Year'];
export const SECTIONS = ['A', 'B', 'C'];

// The SMS verification code is mocked. It is printed in the browser console
// (F12 -> Console) and is always this value until a real SMS service is added.
export const DEMO_CODE = '123456';

// DEMO LOGINS
//   Admin   A-0001  /  Admin@123
//   others          /  Stride@123
export const initialUsers = [
  { id: 'T-0012', name: 'Ayesha Khan',    role: 'Teacher', phone: '0300 1234567', email: '', address: '', status: 'Active',   password: 'Stride@123' },
  { id: 'S-2301', name: 'Hamza Ali',      role: 'Student', phone: '0301 2345678', email: '', address: '', status: 'Active',   password: 'Stride@123', className: '1st Year', section: 'A', parentIds: ['P-1187'] },
  { id: 'P-1187', name: 'Tariq Mehmood',  role: 'Parent',  phone: '0302 3456789', email: '', address: '', status: 'Active',   password: 'Stride@123', relation: 'Father' },
  { id: 'T-0019', name: 'Sana Iqbal',     role: 'Teacher', phone: '0303 4567890', email: '', address: '', status: 'Inactive', password: 'Stride@123' },
  { id: 'S-2314', name: 'Bilal Ahmed',    role: 'Student', phone: '0304 5678901', email: '', address: '', status: 'Active',   password: 'Stride@123', className: '2nd Year', section: 'B', parentIds: ['P-1204'] },
  { id: 'P-1204', name: 'Farah Naz',      role: 'Parent',  phone: '0305 6789012', email: '', address: '', status: 'Active',   password: 'Stride@123', relation: 'Mother' },
  { id: 'P-1230', name: 'Imran Siddique', role: 'Parent',  phone: '0306 7890123', email: '', address: '', status: 'Active',   password: 'Stride@123', relation: 'Guardian' },
  { id: 'A-0001', name: 'Administrator',  role: 'Admin',   phone: '0300 0000000', email: 'admin@ilm.edu.pk', address: '', status: 'Active', password: 'Admin@123' },
];
