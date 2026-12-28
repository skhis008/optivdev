import type { HTMLAttributes } from "react";

export function GlassCard({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`glass rounded-3xl ${className}`} {...props}>
      {children}
    </div>
  );
}
