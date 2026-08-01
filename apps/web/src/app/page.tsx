import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
      <div className="max-w-3xl text-center px-6">

        <h1 className="text-6xl font-bold">
          PersonaOS
        </h1>

        <p className="mt-4 text-zinc-400 text-xl">
          AI Personal Operating System
        </p>

        <p className="mt-8 text-zinc-500">
          Discover your goals, build your identity,
          and generate a personalized roadmap powered by AI.
        </p>

        <Link
          href="/onboarding"
          className="inline-flex mt-12 rounded-xl bg-white text-black px-8 py-4 font-semibold hover:bg-zinc-300 transition"
        >
          Get Started
        </Link>

      </div>
    </main>
  );
}