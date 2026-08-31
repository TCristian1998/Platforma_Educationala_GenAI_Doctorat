"use client";

import Link from "next/link";
import { useState } from "react";

export default function DashboardPage() {
  const [prompt, setPrompt] = useState("");

  return (
    <main className="min-h-screen bg-[#f4f0e9] text-[#211a16]">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 hidden h-screen w-72 flex-col bg-[#17120f] p-7 text-white lg:flex">
        {/* LOGO */}
        <Link href="/">
          <p className="text-xs tracking-[0.35em] text-[#d0b08a]">
            EDUCATIONAL AI
          </p>

          <h1 className="mt-2 text-2xl font-light tracking-[0.08em]">
            STUDENT AI
          </h1>
        </Link>

        {/* NAVIGATION */}
        <nav className="mt-14 space-y-2">
          <SidebarItem active label="Overview" />

          <SidebarItem label="My Courses" />

          <SidebarItem label="AI Tutor" />

          <SidebarItem label="Quizzes" />

          <SidebarItem label="Progress" />
        </nav>

        <div className="mt-auto">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#d0a776]">
              Student plan
            </p>

            <p className="mt-2 text-sm text-white/45">
              Keep learning consistently and track your progress.
            </p>
          </div>

          <button className="mt-5 w-full rounded-xl border border-white/10 py-3 text-left text-sm text-white/45 transition hover:border-white/20 hover:text-white">
            Sign out
          </button>
        </div>
      </aside>

      {/* CONTENT */}
      <div className="lg:ml-72">
        {/* TOP BAR */}
        <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f4f0e9]/90 backdrop-blur-xl">
          <div className="flex items-center justify-between px-6 py-5 md:px-10">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#a9784b]">
                Dashboard
              </p>

              <h2 className="mt-1 text-xl font-semibold">
                Welcome back.
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden rounded-full border border-black/10 px-5 py-2 text-sm transition hover:bg-black/5 sm:block">
                + New Course
              </button>

              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#211a16] text-sm font-semibold text-white">
                ST
              </div>
            </div>
          </div>
        </header>

        {/* DASHBOARD */}
        <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
          {/* HERO */}
          <section className="relative overflow-hidden rounded-[32px] bg-[#211a16] p-8 text-white md:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,#594333_0%,#211a16_48%,#17120f_80%)]" />

            <div className="relative max-w-2xl">
              <p className="text-xs uppercase tracking-[0.25em] text-[#d0a776]">
                Continue learning
              </p>

              <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
                What would you like to learn today?
              </h1>

              <p className="mt-5 max-w-xl leading-7 text-white/50">
                Ask your AI tutor, continue one of your courses or test
                yourself with a new quiz.
              </p>
            </div>

            {/* AI INPUT */}
            <div className="relative mt-9 flex max-w-3xl flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 backdrop-blur sm:flex-row">
              <input
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="Ask your AI tutor something..."
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-white outline-none placeholder:text-white/30"
              />

              <button className="rounded-xl bg-[#d0a776] px-7 py-3 font-semibold text-black transition hover:bg-[#e3bd91]">
                ASK AI
              </button>
            </div>
          </section>

          {/* STATS */}
          <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              value="3"
              label="Active courses"
              description="Currently learning"
            />

            <StatCard
              value="12"
              label="Quizzes completed"
              description="Across all courses"
            />

            <StatCard
              value="78%"
              label="Average score"
              description="Quiz performance"
            />

            <StatCard
              value="8h"
              label="Study time"
              description="This week"
            />
          </section>

          {/* MAIN GRID */}
          <section className="mt-10 grid gap-8 xl:grid-cols-[1.5fr_1fr]">
            {/* COURSES */}
            <div>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#a9784b]">
                    Learning
                  </p>

                  <h2 className="mt-1 text-2xl font-semibold">
                    Continue your courses
                  </h2>
                </div>

                <button className="text-sm font-medium text-[#a9784b]">
                  View all
                </button>
              </div>

              <div className="space-y-4">
                <CourseCard
                  title="Introduction to Artificial Intelligence"
                  category="Computer Science"
                  progress={68}
                />

                <CourseCard
                  title="Calculus & Mathematical Analysis"
                  category="Mathematics"
                  progress={42}
                />

                <CourseCard
                  title="Modern European History"
                  category="History"
                  progress={81}
                />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#a9784b]">
                AI Insights
              </p>

              <h2 className="mt-1 text-2xl font-semibold">
                Recommended for you
              </h2>

              <div className="mt-5 rounded-[28px] bg-[#e7ded1] p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#b98552] font-semibold text-white">
                  AI
                </div>

                <h3 className="mt-6 text-xl font-semibold">
                  Review derivatives
                </h3>

                <p className="mt-3 text-sm leading-6 text-black/50">
                  Your latest quiz suggests that derivatives and chain
                  rule exercises would be useful to review.
                </p>

                <button className="mt-6 rounded-full bg-[#211a16] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3a2e27]">
                  START REVIEW
                </button>
              </div>

              {/* QUICK ACTIONS */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <QuickAction
                  title="New Quiz"
                  text="Test yourself"
                />

                <QuickAction
                  title="Study Plan"
                  text="Plan your week"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

function SidebarItem({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <button
      className={`w-full rounded-xl px-4 py-3 text-left text-sm transition ${
        active
          ? "bg-[#d0a776] font-semibold text-black"
          : "text-white/50 hover:bg-white/[0.05] hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

function StatCard({
  value,
  label,
  description,
}: {
  value: string;
  label: string;
  description: string;
}) {
  return (
    <div className="border border-black/5 bg-white p-6">
      <p className="text-3xl font-semibold">{value}</p>

      <p className="mt-3 font-medium">{label}</p>

      <p className="mt-1 text-sm text-black/40">
        {description}
      </p>
    </div>
  );
}

function CourseCard({
  title,
  category,
  progress,
}: {
  title: string;
  category: string;
  progress: number;
}) {
  return (
    <div className="group border border-black/5 bg-white p-6 transition hover:border-[#b98552]/30">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#b98552]">
            {category}
          </p>

          <h3 className="mt-2 text-lg font-semibold">
            {title}
          </h3>
        </div>

        <button className="shrink-0 rounded-full border border-black/10 px-4 py-2 text-xs font-medium transition group-hover:bg-[#211a16] group-hover:text-white">
          CONTINUE
        </button>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between text-xs text-black/40">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-black/5">
          <div
            className="h-full rounded-full bg-[#b98552]"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

function QuickAction({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <button className="border border-black/5 bg-white p-5 text-left transition hover:border-[#b98552]/30">
      <p className="font-semibold">{title}</p>

      <p className="mt-1 text-sm text-black/40">
        {text}
      </p>
    </button>
  );
}