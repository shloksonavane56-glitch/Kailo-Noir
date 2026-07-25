import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold">KAILO</h1>

      <p className="mt-4 text-neutral-400">
        Decision Intelligence for Founders
      </p>

      <Link
        href="/dashboard"
        className="mt-10 rounded-xl bg-white px-6 py-3 text-black font-semibold"
      >
        Enter Dashboard
      </Link>
    </main>
  );
}