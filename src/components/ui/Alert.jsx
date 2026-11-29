// Coloured message box. type = "success" (green) | "error" (red)
const styles = {
  success: 'bg-green-100 text-green-800 border-green-300',
  error: 'bg-red-100 text-red-800 border-red-300',
};

export default function Alert({ type = 'success', weight = 'semibold', children, className = '' }) {
  if (!children) return null;
  return (
    <div
      role={type === 'error' ? 'alert' : 'status'}
      className={`rounded-field border px-3.5 py-3 text-sm ${weight === 'medium' ? 'font-medium' : 'font-semibold'} ${styles[type]} ${className}`}
    >
      {children}
    </div>
  );
}
