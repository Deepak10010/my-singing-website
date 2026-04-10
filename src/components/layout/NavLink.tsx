"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
        isActive
          ? "text-gold-400"
          : "text-cream-100 hover:text-gold-400"
      }`}
    >
      {children}
    </Link>
  );
}
