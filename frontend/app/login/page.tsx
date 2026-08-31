"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const supabase = createClient();

    const { error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#17120f] px-6 text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,#4a382c_0%,#251c17_38%,#17120f_72%)]" />

      <div className="absolute left-[15%] top-[20%] h-4 w-4 rotate-45 border border-[#d0b08a]/20" />

      <div className="absolute bottom-[18%] right-[18%] h-5 w-5 rotate-45 border border-[#d0b08a]/15" />

      {/* LOGIN CARD */}
      <div className="relative w-full max-w-md">
        <div className="absolute -inset-16 rounded-full bg-[#c9a178]/10 blur-3xl" />

        <div className="relative rounded-[32px] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-xl md:p-10">
          {/* LOGO */}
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

          {/* TITLE */}
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#cba67f]">
              Welcome back
            </p>

            <h2 className="mt-3 text-3xl font-medium">
              Sign in to continue learning.
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/45">
              Access your courses, AI tutor, quizzes and
              learning progress.
            </p>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5"
          >
            {/* EMAIL */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm text-white/65"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="student@example.com"
                autoComplete="email"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-white/20 focus:border-[#d0a776]/60 focus:bg-black/30"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm text-white/65"
                >
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-[#d0a776] transition hover:text-[#e3bd91]"
                >
                  Forgot password?
                </button>
              </div>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-white outline-none transition placeholder:text-white/20 focus:border-[#d0a776]/60 focus:bg-black/30"
              />
            </div>

            {/* ERROR */}
            {error && (
              <p className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm text-red-300">
                {error}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-[#d0a776] py-4 font-semibold text-black transition hover:bg-[#e3bd91] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          {/* REGISTER */}
          <div className="mt-8 border-t border-white/10 pt-7 text-center">
            <p className="text-sm text-white/40">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-[#d0a776] transition hover:text-[#e3bd91]"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>

        {/* BACK TO HOME */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-white/35 transition hover:text-[#d0a776]"
          >
            ← Back to Student AI
          </Link>
        </div>
      </div>
    </main>
  );
}