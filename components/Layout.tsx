import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export const Layout = ({ children }: Props) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black via-neutral-950 to-black">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              3D Pizza
            </span>
            <span className="text-lg font-semibold">PizzaForge</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/menu">Menu</Link>
            <Link href="/builder">Build Your Pizza</Link>
            <Link href="/orders">Orders</Link>
            <Link href="/contact">Contact</Link>
            <Link
              href="/cart"
              className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white shadow-lg shadow-primary/40"
            >
              Cart
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-8">
        {children}
      </main>
      <footer className="border-t border-white/10 py-6 text-xs text-white/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
          <span>© {new Date().getFullYear()} PizzaForge. All rights reserved.</span>
          <div className="flex gap-4">
            <Link href="/admin">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
