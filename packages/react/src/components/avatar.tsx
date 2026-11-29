import type { ReactNode } from "react";
import { cx } from "../utils";

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function initials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export function Avatar({ src, alt, name = "", size = "md", className }: AvatarProps) {
  return (
    <span className={cx("uc-avatar", size !== "md" && `uc-avatar--${size}`, className)} title={alt ?? (name || undefined)}>
      {src ? <img src={src} alt={alt ?? name} /> : <span aria-hidden="true">{initials(name) || "?"}</span>}
      {!src && name ? <span className="uc-visually-hidden">{name}</span> : null}
    </span>
  );
}

export function AvatarGroup({ children }: { children: ReactNode }) {
  return <span className="uc-avatar-group">{children}</span>;
}
