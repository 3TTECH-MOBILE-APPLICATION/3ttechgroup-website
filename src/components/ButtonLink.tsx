import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonLinkProps = {
  children: ReactNode;
  to: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function ButtonLink({
  children,
  to,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const variantClasses =
    variant === "primary"
      ? "bg-brand-600 text-white hover:bg-brand-700"
      : "border border-line bg-white text-ink hover:bg-warm";

  return (
    <Link
      to={to}
      className={`action ${variantClasses} ${className}`}
    >
      {children}
    </Link>
  );
}
