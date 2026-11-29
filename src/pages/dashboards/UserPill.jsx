// The rounded "AD  Administrator / Role: Admin" box at the top right of a dashboard
import Avatar from '../../components/ui/Avatar';

export default function UserPill({ user }) {
  return (
    <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4">
      <Avatar name={user.name} />
      <div className="flex flex-col">
        <span className="text-sm font-semibold">{user.name}</span>
        <span className="text-xs text-slate-600">Role: {user.role}</span>
      </div>
    </div>
  );
}
