// One Button for the whole app. Pass `to="/path"` to make it a link, otherwise it is a <button>.
//   variant: primary (blue) | secondary (white, grey border) | outline (white, blue border) | ghost (no box)
//   size:    lg (48px, 16px text) | md (48px, 15px text) | sm (44px, 14px text)
import { Link } from 'react-router-dom';

const base =
  'inline-flex items-center justify-center font-sans font-semibold transition-colors cursor-pointer ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed';

const variants = {
  primary: 'bg-primary text-white hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-600',
  secondary: 'border border-slate-400 bg-white text-slate-900 hover:bg-slate-50 disabled:bg-slate-200 disabled:text-slate-600',
  outline: 'border border-primary bg-white text-primary hover:bg-blue-50',
  ghost: 'bg-transparent hover:underline',
};

const sizes = {
  lg: 'min-h-12 px-7 text-base rounded-field',
  md: 'min-h-12 px-5 text-[15px] rounded-field',
  sm: 'min-h-11 px-3 text-sm rounded-lg',
};

export default function Button({ to, variant = 'primary', size = 'lg', className = '', type = 'button', ...props }) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props} />;
  return <button type={type} className={cls} {...props} />;
}
