import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="space-y-4">
      <p className="text-slate-300">Hostaway/Lodgify-style platform with owner, guest, and admin experience.</p>
      <div className="flex gap-3">
        <Link href="/search" className="glass px-4 py-2">Search listings</Link>
        <Link href="/dashboard" className="glass px-4 py-2">Host dashboard</Link>
      </div>
    </main>
  );
}
