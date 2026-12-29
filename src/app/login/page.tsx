import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Signed out" };

export default function LoginPage() {
  return (
    <main className="brand-panel grid flex-1 place-items-center p-4">
      <div className="card w-full max-w-sm space-y-4 p-8 text-center text-foreground">
        <Image src="/logo.png" alt="PDS Global" width={64} height={61} className="mx-auto" />
        <h1 className="text-2xl font-bold">You are signed out</h1>
        <p className="text-sm text-muted">Sign-in is not set up yet.</p>
        <Link href="/dashboard" className="btn-gold">
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}
