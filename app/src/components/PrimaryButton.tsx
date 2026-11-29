import type React from "react";

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

function PrimaryButton({ children, ...props }: PrimaryButtonProps) {
  return (
    <button
      {...props}
      className="p-3 bg-primary rounded-md w-full text-white font-bold cursor-pointer"
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
