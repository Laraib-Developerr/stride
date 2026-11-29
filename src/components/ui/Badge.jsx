// Small rounded label.  variant: role (blue) | active (green) | inactive (grey)
const variants = {
  role: 'bg-blue-100 text-blue-900',
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-slate-200 text-slate-700',
};

export default function Badge({ variant = 'role', className = 'px-3 py-1 text-[13px]', children }) {
  return <span className={`rounded-full font-semibold ${variants[variant]} ${className}`}>{children}</span>;
}
