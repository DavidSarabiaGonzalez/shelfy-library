import type React from "react";

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

function PrimaryButton({
  children,
  className = "",
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      {...props}
      className={`p3  bg-primary rounded-md text-white font-bold cursor-pointer text-nowrap ${className}`}
    >
      {children}
    </button>
  );
}

export default PrimaryButton;
