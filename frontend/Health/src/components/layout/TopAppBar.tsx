import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeftIcon, UserIcon, XIcon } from "../ui/Icons";

interface TopAppBarProps {
  title: string;

  leading?: "back" | "close" | "avatar" | "none";
  trailing?: ReactNode;
  onLeadingClick?: () => void;
}

export function TopAppBar({
  title,
  leading = "none",
  trailing,
  onLeadingClick,
}: TopAppBarProps) {
  const navigate = useNavigate();

  function handleLeadingClick() {
    if (onLeadingClick) return onLeadingClick();
    navigate(-1);
  }

  return (
    <header className="w-full sticky top-0 z-40 bg-surface flex items-center justify-between px-5 h-touch">
      <div className="w-10 h-10 flex items-center justify-center">
        {leading === "back" && (
          <button
            aria-label="Go back"
            onClick={handleLeadingClick}
            className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors active:scale-95"
          >
            <ArrowLeftIcon />
          </button>
        )}
        {leading === "close" && (
          <button
            aria-label="Close"
            onClick={handleLeadingClick}
            className="w-10 h-10 rounded-full flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors active:scale-95"
          >
            <XIcon />
          </button>
        )}
        {leading === "avatar" && (
          <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
            <UserIcon />
          </div>
        )}
      </div>

      <h1 className="text-lg font-semibold text-primary tracking-tight">
        {title}
      </h1>

      <div className="w-10 h-10 flex items-center justify-center">
        {trailing}
      </div>
    </header>
  );
}
