import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f7f9] text-zinc-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-64 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.28),_rgba(14,116,144,0.06),_transparent_70%)] blur-2xl" />
          <div className="absolute -bottom-72 right-0 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.2),_transparent_70%)] blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,_rgba(24,24,27,0.06)_1px,_transparent_1px),_linear-gradient(to_bottom,_rgba(24,24,27,0.06)_1px,_transparent_1px)] bg-[size:72px_72px] opacity-40" />
        </div>

        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 sm:px-10">
          <Link
            href="/"
            className="flex items-center gap-3 text-xl font-semibold tracking-tight text-zinc-900 transition hover:text-zinc-700"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-700 backdrop-blur">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="2" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
                <path d="M8 16l4-8 4 8-4-2-4 2z" />
              </svg>
            </span>
            <span className="text-xl font-semibold tracking-tight">
              MoneyCompass
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
              by Dhruv Khandave
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/signin"
              className="rounded-full border border-zinc-900 bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-zinc-200 bg-white/70 px-5 py-2 text-sm font-medium text-zinc-700 backdrop-blur transition hover:border-zinc-300 hover:text-zinc-900"
            >
              Create Account
            </Link>
          </div>
        </header>

        <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 pb-24 pt-16 sm:px-10 sm:pt-24">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 backdrop-blur">
              Agentic Personal Finance
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-6xl">
              An agentic system that decides{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-sky-500 bg-clip-text text-transparent">
                what financial help you actually need.
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-600 sm:text-xl">
              MoneyCompass is not a chatbot. It classifies you into a financial
              mode, gates the support you receive, and executes the right
              actions so you never drown in advice.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 sm:text-xl">
              No advice overload. No guessing. Just the right financial actions,
              delivered with calm precision.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/signin"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-7 py-3 text-base font-semibold text-white shadow-[0_16px_40px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                Get Started
              </Link>
              <div className="flex items-center gap-3 text-sm text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Built for people who want decisive, intelligent money guidance.
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
