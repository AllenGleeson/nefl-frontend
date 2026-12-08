// src/components/About/index.tsx
// Placeholder about page: the site is a display demo, so all copy here is invented.
import Image from "next/image";
import Link from "next/link";
import { HeartHandshake, Shield, Sprout, Users } from "lucide-react";
import { assetUrl } from "@/utils/assetUrl";
import { buttonStyles } from "@/components/ui/Button";

const stats = [
  { value: "1980", label: "Founded" },
  { value: "40+", label: "Clubs" },
  { value: "60+", label: "Teams" },
  { value: "9", label: "Divisions" },
];

const values = [
  {
    icon: Users,
    title: "Football for everyone",
    text: "Men's and women's divisions at every level, so every club can find a competitive home.",
  },
  {
    icon: Sprout,
    title: "Grassroots first",
    text: "We support clubs from their first season, with guidance on registration, grounds and volunteers.",
  },
  {
    icon: Shield,
    title: "Fair and well run",
    text: "Clear rules, qualified referees and a volunteer committee that answers to its member clubs.",
  },
  {
    icon: HeartHandshake,
    title: "Rooted in the community",
    text: "Our clubs are run by local people, and matchday brings towns and villages together every weekend.",
  },
];

const milestones = [
  { year: "1980", text: "The league kicks off with eight teams playing on borrowed pitches." },
  { year: "1990s", text: "Rapid growth brings new divisions and the first league cup." },
  { year: "2000s", text: "The league opens its own grounds and launches a women's section." },
  { year: "Today", text: "More than 40 clubs compete across nine divisions every season." },
];

export default function About() {
  return (
    <div className="about-page bg-[var(--md-surface)] min-h-screen">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[var(--md-primary)] text-[var(--md-on-primary)]">
        <Image
          src={assetUrl("/images/clubspage.webp")}
          alt=""
          fill
          priority
          className="object-cover -z-10 opacity-30"
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--md-primary)] via-[var(--md-primary)]/85 to-[var(--md-primary)]/40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--md-primary-container)]">
            About the league
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold max-w-3xl leading-tight">
            Over four decades of community football
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl">
            The Summit Football League began with a handful of local teams and has grown into one of the largest
            amateur leagues in the country.
          </p>

          <dl className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm px-4 py-3">
                <dt className="text-xs text-white/70">{s.label}</dt>
                <dd className="text-2xl sm:text-3xl font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
        {/* Story + milestones */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10" aria-labelledby="story-title">
          <div>
            <h2 id="story-title" className="text-2xl sm:text-3xl font-bold text-[var(--md-on-surface)]">
              Our story
            </h2>
            <div className="mt-4 space-y-4 text-[var(--md-on-surface-variant)] leading-relaxed">
              <p>
                In 1980 a group of club secretaries agreed that their teams deserved a proper league, with fixtures,
                referees and a trophy at the end of the season. Eight teams signed up for the first campaign.
              </p>
              <p>
                Word spread quickly. New clubs joined every year, extra divisions followed, and the league eventually
                opened grounds of its own to host cup finals and representative matches.
              </p>
              <p>
                Today the league is run by volunteers on behalf of its member clubs, and its aim hasn&apos;t changed:
                give everyone who wants to play a well-organised game every weekend.
              </p>
            </div>
          </div>

          <ol className="relative border-l-2 border-[var(--md-outline-variant)] ml-2 space-y-6">
            {milestones.map((m) => (
              <li key={m.year} className="pl-6 relative">
                <span
                  className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[var(--md-primary)] ring-4 ring-[var(--md-surface)]"
                  aria-hidden
                />
                <p className="text-sm font-semibold text-[var(--md-primary)]">{m.year}</p>
                <p className="mt-1 text-[var(--md-on-surface)]">{m.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Values */}
        <section aria-labelledby="values-title">
          <h2 id="values-title" className="text-2xl sm:text-3xl font-bold text-[var(--md-on-surface)]">
            What we stand for
          </h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl bg-[var(--md-surface-container-low)] border border-[var(--md-outline-variant)] p-5"
              >
                <Icon className="w-6 h-6 text-[var(--md-primary)]" aria-hidden />
                <h3 className="mt-3 font-semibold text-[var(--md-on-surface)]">{title}</h3>
                <p className="mt-1 text-sm text-[var(--md-on-surface-variant)]">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold">Want to join the league?</h2>
            <p className="mt-1 opacity-80">New clubs are welcome every season. Get in touch to find out how.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/clubs" className={buttonStyles({ variant: "outline" })}>
              Meet the clubs
            </Link>
            <Link href="/contact" className={buttonStyles()}>
              Contact us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
