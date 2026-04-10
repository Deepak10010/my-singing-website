"use client";

import { useEffect } from "react";
import { NavLink } from "./NavLink";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}

export function MobileNav({ isOpen, onClose, links }: MobileNavProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="absolute right-0 top-0 h-full w-72 animate-slide-right bg-surface-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-surface-600 px-6 py-5">
          <span className="font-display text-lg font-bold text-gold-400">
            Menu
          </span>
          <button
            onClick={onClose}
            className="p-1 text-cream-200 transition-colors hover:text-gold-400"
            aria-label="Close menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-4 py-6">
          {links.map((link) => (
            <div key={link.href} className="px-2 py-3">
              <NavLink href={link.href} onClick={onClose}>
                {link.label}
              </NavLink>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
