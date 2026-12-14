import type { ReactNode } from "react";

type EditorialSplitProps = {
  primary: ReactNode;
  secondary: ReactNode;
  align?: "center" | "start";
  className?: string;
};

export default function EditorialSplit({
  primary,
  secondary,
  align = "center",
  className = "",
}: EditorialSplitProps) {
  const alignClass = align === "start" ? "lg:items-start" : "lg:items-center";

  return (
    <div
      className={`grid gap-12 lg:grid-cols-[1.2fr_0.8fr] ${alignClass} ${className}`}
    >
      <div>{primary}</div>
      <div>{secondary}</div>
    </div>
  );
}
