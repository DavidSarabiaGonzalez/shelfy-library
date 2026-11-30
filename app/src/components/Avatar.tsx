import { useAuth } from "../context/AuthContext";

function Avatar() {
  const { profile, role } = useAuth();

  const fullName = [profile?.name, profile?.surname].filter(Boolean).join(" ");

  return (
    <div className="flex-row mt-auto gap-3 md:p-4 md:border-t border-[#5A4636] md:flex items-center">
      <img
        src="/src/assets/Placeholder_Avatar.webp"
        alt=""
        className="w-10 h-10 aspect-square rounded-[10px] text-2xl"
      />
      <div className="hidden md:flex flex-col">
        <p>{fullName}</p>
        <p className="capitalize">{role?.toLowerCase()}</p>
      </div>
    </div>
  );
}

export default Avatar;
