import { ReactNode, ButtonHTMLAttributes } from "react";

interface PixelButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "solid" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export default function PixelButton({
  children,
  variant = "solid",
  size = "md",
  loading = false,
  className = "",
  disabled,
  ...props
}: PixelButtonProps) {
  const sizeClass = {
    sm: "text-[8px] px-4 py-2",
    md: "text-[10px] px-6 py-3",
    lg: "text-[12px] px-8 py-4",
  }[size];

  const isDisabled = disabled || loading;

  return (
    <button
      className={`
        ${variant === "solid" ? "btn-pixel" : "btn-pixel-outline"}
        ${sizeClass}
        ${isDisabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""}
        ${className}
      `}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 bg-white animate-pulse" />
          <span className="inline-block w-2 h-2 bg-white animate-pulse [animation-delay:0.2s]" />
          <span className="inline-block w-2 h-2 bg-white animate-pulse [animation-delay:0.4s]" />
        </span>
      ) : children}
    </button>
  );
}
