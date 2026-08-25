export default function Home() {
  return (
    <main className="min-h-screen bg-[#17120f] text-white">
      {/* HEADER */}
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#17120f]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
          <div>
            <p className="text-xs tracking-[0.35em] text-[#d0b08a]">
              EDUCATIONAL AI
            </p>

            <h1 className="mt-1 text-2xl font-light tracking-[0.08em]">
              STUDENT AI
            </h1>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home" className="text-[#d0b08a]">
              HOME
            </a>

            <a href="#features" className="transition hover:text-[#d0b08a]">
              FEATURES
            </a>

            <a href="#courses" className="transition hover:text-[#d0b08a]">
              COURSES
            </a>

            <a href="#about" className="transition hover:text-[#d0b08a]">
              ABOUT
            </a>

            <a href="#contact" className="transition hover:text-[#d0b08a]">
              CONTACT
            </a>
          </nav>

          <button className="rounded-full border border-[#d0b08a] px-5 py-2 text-sm text-[#d0b08a] transition hover:bg-[#d0b08a] hover:text-black">
            SIGN IN
          </button>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden pt-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,#4a382c_0%,#251c17_35%,#17120f_70%)]" />

        <div className="absolute left-[20%] top-[22%] h-4 w-4 rotate-45 border border-[#d0b08a]/20" />
        <div className="absolute right-[15%] top-[30%] h-4 w-4 rotate-45 border border-[#d0b08a]/20" />
        <div className="absolute bottom-[20%] right-[25%] text-4xl text-[#d0b08a]/10">
          ☆
        </div>

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-8 py-20 md:grid-cols-2">
          {/* LEFT */}
          <div>
            <p className="mb-5 text-sm font-medium text-[#d0b08a]">
              AI Tutor for Students
            </p>

            <h2 className="max-w-xl text-5xl font-semibold leading-[1.05] md:text-7xl">
              Learn more
              <span className="font-light text-[#d0b08a]"> intelligently.</span>
            </h2>

            <p className="mt-8 max-w-lg text-lg leading-8 text-white/55">
              An AI-powered educational platform designed for clear
              explanations, quizzes, courses, and personalized learning.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="rounded-full border border-[#cfa474] px-7 py-3 text-sm font-medium text-[#d5ae82] transition hover:bg-[#d0a776] hover:text-black">
                START LEARNING
              </button>

              <button className="rounded-full bg-[#d0a776] px-7 py-3 text-sm font-semibold text-black transition hover:bg-[#e3bd91]">
                EXPLORE THE PLATFORM
              </button>
            </div>
          </div>

          {/* RIGHT - AI CARD */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-lg">
              <div className="absolute -inset-16 rounded-full bg-[#c9a178]/10 blur-3xl" />

              <div className="relative rounded-[32px] border border-white/10 bg-white/[0.06] p-8 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#cba67f]">
                      AI Tutor
                    </p>

                    <h3 className="mt-2 text-2xl font-medium">
                      What would you like to learn today?
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d0a776] text-xl text-black">
                    AI
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-5">
                  <p className="text-sm text-white/40">
                    Ask something about your course...
                  </p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <button className="rounded-xl border border-white/10 p-4 text-left text-sm text-white/70 transition hover:bg-white/10">
                    Explain a concept
                  </button>

                  <button className="rounded-xl border border-white/10 p-4 text-left text-sm text-white/70 transition hover:bg-white/10">
                    Generate a quiz
                  </button>

                  <button className="rounded-xl border border-white/10 p-4 text-left text-sm text-white/70 transition hover:bg-white/10">
                    Analyze my course
                  </button>

                  <button className="rounded-xl border border-white/10 p-4 text-left text-sm text-white/70 transition hover:bg-white/10">
                    Create a study plan
                  </button>
                </div>

                <button className="mt-6 w-full rounded-xl bg-[#d0a776] py-4 font-semibold text-black transition hover:bg-[#e1bb8f]">
                  ASK AI
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMALL NAV STRIP */}
      <section className="border-y border-[#c6a37c]/20 bg-[#ede2d4] text-[#6c5948]">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-10 px-8 py-4 text-xs font-medium uppercase tracking-wider">
          <span>AI Tutor</span>
          <span>Courses</span>
          <span>Quizzes</span>
          <span>Progress</span>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-[#f7f4ef] px-8 py-28 text-[#211a16]">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-4">
            <FeatureCard
              number="01"
              title="Learn from your own courses"
              text="Upload learning materials and get explanations based on your own content."
            />

            <FeatureCard
              number="02"
              title="Personal AI Tutor"
              text="Ask questions and receive clear, step-by-step explanations."
            />

            <FeatureCard
              number="03"
              title="Smart Quizzes"
              text="Test your knowledge with automatically generated questions."
            />

            <FeatureCard
              number="04"
              title="Track Your Progress"
              text="See what you understand and where you need more practice."
            />
          </div>

          <div className="mt-28 grid items-center gap-14 md:grid-cols-2">
            <div className="flex min-h-[420px] items-center justify-center rounded-3xl bg-[#1d1714]">
              <div className="text-center">
                <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-[#d0a776]/30 text-4xl text-[#d0a776]">
                  AI
                </div>

                <p className="mt-6 text-sm uppercase tracking-[0.25em] text-white/40">
                  Learning Assistant
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#b38250]">
                Personalized Education
              </p>

              <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">
                Beyond every course, there is a better learning experience.
              </h2>

              <p className="mt-6 max-w-lg text-lg leading-8 text-black/55">
                Turn information into real knowledge through explanations,
                exercises, questions, and feedback in one place.
              </p>

              <button className="mt-8 rounded-full bg-[#b98552] px-7 py-3 text-sm font-semibold text-white">
                LEARN MORE
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="border border-black/10 bg-white p-7">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#b98552] text-xs font-semibold text-white">
        {number}
      </div>

      <h3 className="mt-6 text-lg font-semibold">{title}</h3>

      <p className="mt-4 text-sm leading-6 text-black/50">{text}</p>
    </div>
  );
}