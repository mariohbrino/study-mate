import { SignInButton, SignUpButton } from "@clerk/nextjs";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  GraduationCap,
  ListChecks,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Plan your courses, organize assignments, and make time for focused study with Study Mate.",
};

const features = [
  {
    icon: BookOpen,
    title: "Manage your courses",
    description:
      "Keep your courses organized in one place. Create and manage your subjects so you always know what you are studying.",
    number: "01",
  },
  {
    icon: ListChecks,
    title: "Stay on top of assignments",
    description:
      "Keep track of your tasks, monitor deadlines, and organize your academic work without losing sight of what matters.",
    number: "02",
  },
  {
    icon: CalendarDays,
    title: "Plan your study sessions",
    description:
      "Make time for focused learning. Organize your study sessions and build a routine that supports your goals.",
    number: "03",
  },
];

export default function Home() {
  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero section */}
      <section className="via-background to-background dark:via-background dark:to-background relative isolate min-h-[620px] overflow-hidden bg-gradient-to-br from-indigo-50 dark:from-indigo-950/40">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-40 -z-10 size-[520px] rounded-full bg-indigo-400/20 blur-[110px] dark:bg-indigo-500/15"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-48 left-1/3 -z-10 size-[420px] rounded-full bg-violet-400/15 blur-[100px]"
        />

        <div className="mx-auto grid min-h-[620px] max-w-7xl items-end gap-12 px-6 pt-16 pb-20 lg:grid-cols-2 lg:gap-16 lg:pb-28">
          <div className="max-w-2xl self-end">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm dark:border-indigo-400/20 dark:bg-zinc-900/70 dark:text-indigo-300">
              <Sparkles size={16} aria-hidden="true" />
              Your learning journey, organized
            </div>

            <h1 className="text-5xl leading-[1.08] font-bold tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl dark:text-white">
              Make every
              <span className="block text-indigo-700 dark:text-indigo-300">
                study session
              </span>
              count.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-700 sm:text-xl dark:text-zinc-300">
              Study Mate helps students organize courses, manage assignments,
              and plan study sessions so they can stay focused and make progress
              toward their academic goals.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <SignUpButton>
                <button className="dark:bg-primary dark:text-primary-foreground focus-visible:ring-ring inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-indigo-700 px-7 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2">
                  Get started
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </SignUpButton>

              <SignInButton>
                <button className="border-border bg-background/80 text-foreground hover:bg-accent focus-visible:ring-ring inline-flex h-12 cursor-pointer items-center rounded-full border px-7 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-offset-2">
                  Sign in
                </button>
              </SignInButton>
            </div>

            <p className="text-muted-foreground mt-6 text-sm">
              One place for your courses, assignments, and study plans.
            </p>
          </div>

          {/* Decorative study dashboard preview */}
          <div
            aria-label="Illustration of the Study Mate learning workspace"
            className="relative mx-auto w-full max-w-lg self-center lg:mt-12"
          >
            <div className="absolute -inset-6 rounded-[2rem] bg-indigo-400/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/70 bg-white/80 p-5 shadow-2xl shadow-indigo-950/10 backdrop-blur-xl sm:p-7 dark:border-zinc-700 dark:bg-zinc-900/85">
              <div className="border-border flex items-center justify-between border-b pb-5">
                <div>
                  <p className="text-foreground text-sm font-semibold">
                    Your study space
                  </p>
                  <p className="text-muted-foreground mt-1 text-xs">
                    Everything in one place
                  </p>
                </div>
                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
                  <GraduationCap size={25} aria-hidden="true" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="border-border bg-background flex items-center gap-4 rounded-2xl border p-4">
                  <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
                    <BookOpen size={22} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground font-semibold">Courses</p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Organize your subjects
                    </p>
                  </div>
                  <CheckCircle2
                    size={20}
                    className="text-indigo-700 dark:text-indigo-300"
                    aria-hidden="true"
                  />
                </div>

                <div className="border-border bg-background flex items-center gap-4 rounded-2xl border p-4">
                  <div className="rounded-xl bg-violet-100 p-3 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300">
                    <ListChecks size={22} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground font-semibold">Assignments</p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Keep track of your tasks
                    </p>
                  </div>
                  <CheckCircle2
                    size={20}
                    className="text-indigo-700 dark:text-indigo-300"
                    aria-hidden="true"
                  />
                </div>

                <div className="border-border bg-background flex items-center gap-4 rounded-2xl border p-4">
                  <div className="rounded-xl bg-sky-100 p-3 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">
                    <Clock3 size={22} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-foreground font-semibold">
                      Study sessions
                    </p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      Make time for focused learning
                    </p>
                  </div>
                  <CheckCircle2
                    size={20}
                    className="text-indigo-700 dark:text-indigo-300"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-indigo-50 p-5 dark:bg-indigo-400/10">
                <div className="flex items-center gap-3">
                  <Sparkles
                    size={20}
                    className="text-indigo-700 dark:text-indigo-300"
                    aria-hidden="true"
                  />
                  <p className="text-foreground text-sm font-semibold">
                    Your goals start with a plan.
                  </p>
                </div>
                <p className="text-muted-foreground mt-2 text-xs leading-5">
                  Bring your academic activities together and take the next step
                  in your learning journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features section */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold tracking-widest text-indigo-700 uppercase dark:text-indigo-300">
              Everything you need
            </span>
            <h2 className="text-foreground mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              A better way to manage student life
            </h2>
            <p className="text-muted-foreground mt-5 leading-7">
              Studying involves more than attending classes. Study Mate brings
              your important academic activities together to help you stay
              organized and focused.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.number}
                  className="group border-border bg-card hover:border-primary/40 hover:shadow-primary/5 rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-100 p-3 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
                      <Icon size={25} aria-hidden="true" />
                    </div>
                    <span className="text-muted-foreground font-mono text-sm">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="text-card-foreground mt-7 text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground mt-3 leading-7">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-zinc-950 px-7 py-16 text-center text-white sm:px-12 dark:bg-indigo-950">
          <div className="mx-auto max-w-2xl">
            <GraduationCap
              size={38}
              className="mx-auto text-indigo-300"
              aria-hidden="true"
            />
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Take control of your study journey.
            </h2>
            <p className="mt-5 leading-7 text-zinc-300">
              Start organizing your courses, assignments, and study sessions
              with Study Mate.
            </p>

            <div className="mt-8">
              <SignUpButton>
                <button className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-zinc-950 transition hover:bg-indigo-100 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950">
                  Get started today
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </SignUpButton>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-border border-t px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <Link href="/" className="text-foreground font-bold tracking-tight">
            Study Mate
          </Link>
          <p className="text-muted-foreground text-sm">
            Helping students stay organized and focused on their goals.
          </p>
        </div>
      </footer>
    </main>
  );
}
