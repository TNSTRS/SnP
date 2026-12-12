"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  ShoppingBag,
  Search,
  Volume2,
  ChevronDown,
  Store,
} from "lucide-react";

import { navigationItems } from "@/constants/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[#302a3e] bg-[#0c0b12]">

      {/* TOP NAVIGATION */}
      <div className="flex h-20 items-center justify-between gap-6 px-6 lg:px-12">

        <Link href="/" className="flex shrink-0 items-center gap-2 text-2xl font-black text-white">
          <ShoppingBag size={27} />

          <span>
            Shop<span className="text-[#a98adf]">N</span>Play
          </span>
        </Link>

        {/* SEARCH */}
        <div className="hidden max-w-xl flex-1 items-center gap-3 rounded-xl border border-[#302a3e] bg-[#171620] px-4 py-3 text-[#a6a0b5] md:flex">
          <Search size={19} />

          <input
            type="text"
            placeholder="Find your next favorite..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#a6a0b5]"
          />

          <span className="rounded border border-[#302a3e] px-2 text-xs">
            /
          </span>
        </div>

        {/* ACTIONS */}
        <div className="flex shrink-0 items-center gap-3">

          <div className="flex items-center gap-2 rounded-xl border border-[#302a3e] bg-[#171620] px-3 py-2">
            <span>🪙</span>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-white">1,240</p>
              <p className="text-xs text-[#a6a0b5]">Boss Coins</p>
            </div>

            <ChevronDown size={15} className="text-[#a6a0b5]" />
          </div>

          <button
            type="button"
            aria-label="Sound settings"
            className="rounded-lg p-2 text-[#a6a0b5] transition hover:bg-[#201c2c] hover:text-white"
          >
            <Volume2 size={19} />
          </button>

          <button
            type="button"
            aria-label="User profile"
            className="relative rounded-full bg-[#302044] p-2 text-xl"
          >
            🧑🏻‍🚀

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ffcf55] text-xs font-bold text-black">
              4
            </span>
          </button>

        </div>
      </div>

      {/* BOTTOM NAVIGATION */}
      <nav className="flex items-center justify-between gap-4 overflow-x-auto border-t border-[#302a3e] px-6 lg:px-12">

        <div className="flex min-w-max items-center gap-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition ${
                  isActive
                    ? "border-[#a98adf] text-[#c5a9f5]"
                    : "border-transparent text-[#a6a0b5] hover:text-white"
                }`}
              >
                <Icon size={17} />

                {item.name}

                {item.badge && (
                  <span className="rounded bg-[#ffcf55] px-1.5 py-0.5 text-[9px] font-black text-black">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        <Link
          href="/seller-studio"
          className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-[#a6a0b5] transition hover:text-white lg:flex"
        >
          <Store size={17} />
          Seller Studio
        </Link>

      </nav>
    </header>
  );
}