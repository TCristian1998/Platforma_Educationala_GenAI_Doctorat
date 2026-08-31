"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (!fullName || !email || !password) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#17120f] px-6 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#4a382c_0%,#251c17_38%,#17120f_72%)]" />

      <div className="relative w-full max-w-md">
        <div className="absolute -inset-16 rounded-full bg-[#c9a178]/10 blur-3xl" />

        <div className="relative rounded-[32px] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-xl md:p-10">
          <div className="mb-10 text-center">
            <Link href="/">
              <p className="text-xs tracking-[0.35em] text-[#d0b08a]">
                EDUCATIONAL AI
              </p>

              <h1 className="mt-2 text-2xl font-light tracking-[0.08em]">
                STUDENT AI
              </h1>
            </Link>
          </div>

          <p className="text-xs uppercase tracking-[0.25em] text-[#cba67f]">
            Create account
          </p>

          <h2 className="mt-3 text-3xl font-medium">
            Start learning smarter.
          </h2>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-white/65">
                Full name
              </label>

              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none placeholder:text-white/20 focus:border-[#d0a776]/60"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/65">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none placeholder:text-white/20 focus:border-[#d0a776]/60"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/65">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none placeholder:text-white/20 focus:border-[#d0a776]/60"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#d0a776] py-4 font-semibold text-black transition hover:bg-[#e3bd91] disabled:opacity-50"
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-white/40">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[#d0a776]"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}