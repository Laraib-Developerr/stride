import { initials } from '../../utils/validation';

// Round avatar with the user's initials.  size: sm (36px) | lg (88px)
const sizes = { sm: 'size-9 text-sm', lg: 'size-22 text-[30px]' };

export default function Avatar({ name, size = 'sm' }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-900 ${sizes[size]}`}>
      {initials(name)}
    </div>
  );
}
