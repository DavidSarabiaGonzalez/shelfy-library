import { useAuth } from "../../context/AuthContext";

function Avatar() {
  const { profile, role } = useAuth();

  const fullName = [profile?.name].filter(Boolean).join(" ");

  return (
    <div className="flex-row mt-auto gap-3 md:p-4 md:border-t border-[#5A4636] md:flex items-center">
      <img
        src={`${profile?.avatar_url}`}
        alt=""
        className="w-10 h-10 aspect-square rounded-[10px] text-2xl border border-border"
      />
      <div className="hidden md:flex flex-col">
        <p className="text-sm font-bold capitalize">{fullName}</p>
        <p className="capitalize text-sm">{role?.toLowerCase()}</p>
      </div>
    </div>
  );
}

export default Avatar;
