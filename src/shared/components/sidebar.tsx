import Image from "next/image";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ActiveNavLinks, NavList } from "./nav-links";

type Props = { footer: ReactNode; onNavigate?: () => void };

export function Sidebar({ footer, onNavigate }: Props) {
  return (
    <div className="brand-panel flex h-full flex-col gap-8 overflow-y-auto rounded-r-[2rem] p-4 shadow-xl">
      <Link href="/dashboard" onClick={onNavigate} className="flex items-center gap-3 px-2 pt-1">
        <span className="rounded-xl bg-white p-1.5">
          <Image src="/logo.png" alt="" width={30} height={29} />
        </span>
        <span className="font-display text-xl font-bold">
          PDS <span className="text-gold-light">Global</span>
        </span>
      </Link>

      <nav aria-label="Main">
        <p className="mb-2 px-3 text-xs font-bold uppercase tracking-widest text-white/40">Menu</p>
        <Suspense fallback={<NavList onNavigate={onNavigate} />}>
          <ActiveNavLinks onNavigate={onNavigate} />
        </Suspense>
      </nav>

      <div className="mt-auto shrink-0 border-t border-white/10 pt-3">
        {footer}
      </div>
    </div>
  );
}
