
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#352b43] bg-[#1d1927] ${className}`}
    >
      {children}
    </div>
  );
}
