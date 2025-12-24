"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const { email, password, firstName, lastName } = formData;

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (signUpError) {
        throw signUpError;
      }

      const userId = data.user?.id;

      if (!userId) {
        throw new Error("Unable to create user. Please try again.");
      }

      const { error: profileError } = await supabase.from("profiles").insert({
        id: userId,
        first_name: firstName,
        last_name: lastName,
      });

      if (profileError) {
        throw profileError;
      }

      router.push("/signin");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#f6f7f9] text-zinc-900">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-56 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.22),_rgba(14,116,144,0.06),_transparent_70%)] blur-2xl" />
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
          <Link
            href="/signin"
            className="rounded-full border border-zinc-200 bg-white/70 px-5 py-2 text-sm font-medium text-zinc-700 backdrop-blur transition hover:border-zinc-300 hover:text-zinc-900"
          >
            Sign In
          </Link>
        </header>

        <main className="relative mx-auto flex min-h-[calc(100vh-88px)] w-full max-w-6xl flex-col justify-center gap-10 px-6 pb-16 sm:px-10 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500 backdrop-blur">
              Create Account
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-5xl">
              Create your MoneyCompass account
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600">
              We’ll set up your profile first. Your financial intake comes
              next.
            </p>
            <p className="mt-3 text-lg leading-relaxed text-zinc-600">
              This takes less than a minute. No bank connections required.
            </p>
          </div>

          <div className="w-full max-w-xl">
            <div className="rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-[0_28px_70px_rgba(15,23,42,0.08)] backdrop-blur">
              <form className="grid gap-5" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                  <label
                    htmlFor="firstName"
                    className="text-sm font-medium text-zinc-700"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-base text-zinc-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                    placeholder="Jane"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium text-zinc-700"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-base text-zinc-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                    placeholder="Doe"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-zinc-700"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-base text-zinc-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                    placeholder="jane@company.com"
                  />
                </div>
                <div className="grid gap-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-zinc-700"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-zinc-200 bg-white px-4 text-base text-zinc-900 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-200"
                    placeholder="Create a password"
                  />
                </div>
                {error ? (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-emerald-500 px-6 text-base font-semibold text-white shadow-[0_16px_40px_rgba(16,185,129,0.35)] transition hover:-translate-y-0.5 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isLoading ? "Creating..." : "Create Account"}
                </button>
                <Link
                  href="/signin"
                  className="text-center text-sm font-medium text-zinc-500 transition hover:text-zinc-700"
                >
                  Already have an account? Sign in
                </Link>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
