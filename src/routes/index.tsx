import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy, useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  GraduationCap,
  Mail,
  MapPin,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BiDashboard } from "@/components/BiDashboard";
import { DashboardStudio } from "@/components/DashboardStudio";

const DataScene = lazy(() => import("@/components/DataScene"));

const TITLE = "Sahil Mushtaq — Data Analyst | Power BI, SQL, Excel, Python";
const DESCRIPTION =
  "Data analyst portfolio of Sahil Mushtaq: interactive dashboards, SQL analysis and clear reporting with Power BI, Excel and Python.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const EMAIL = "bhat71043@gmail.com";

const NAV = [
  { href: "#about", label: "About" },
  { href: "#studio", label: "Data Studio" },
  { href: "#dashboard", label: "Dashboard" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

const SKILLS = [
  {
    icon: BarChart3,
    name: "Power BI",
    text: "Interactive reports, data modelling and DAX measures that answer real business questions.",
    tags: ["DAX", "Power Query", "Data modelling"],
  },
  {
    icon: FileSpreadsheet,
    name: "Excel",
    text: "Clean, auditable workbooks for quick analysis and day-to-day reporting.",
    tags: ["Pivot tables", "XLOOKUP", "Charts"],
  },
  {
    icon: Database,
    name: "SQL",
    text: "Queries that pull, join and summarise data straight from the source.",
    tags: ["Joins", "CTEs", "Window functions"],
  },
  {
    icon: Code2,
    name: "Python",
    text: "Cleaning and exploring datasets with Pandas, then turning findings into visuals.",
    tags: ["Pandas", "NumPy", "Matplotlib"],
  },
];

const PROJECTS = [
  {
    title: "Retail Sales Performance Dashboard",
    tool: "Power BI",
    text: "A one-page report tracking revenue, profit and orders by region and category, with year-over-year comparison.",
    bars: [38, 52, 46, 68, 60, 82, 94],
  },
  {
    title: "Customer Churn Analysis",
    tool: "Python · Pandas",
    text: "Explored subscription data to find which customer groups leave most often and why.",
    bars: [90, 72, 64, 51, 44, 36, 30],
  },
  {
    title: "HR Attrition Report",
    tool: "Excel",
    text: "Pivot-driven workbook showing attrition by department, tenure and salary band.",
    bars: [44, 70, 35, 58, 80, 42, 62],
  },
  {
    title: "E-commerce Orders Analysis",
    tool: "SQL",
    text: "Queries covering top products, repeat-purchase rate and monthly order trends.",
    bars: [30, 42, 40, 56, 66, 74, 88],
  },
];

const JOURNEY = [
  {
    icon: GraduationCap,
    date: "2022 — Present",
    title: "Bachelor of Computer Applications (BCA)",
    org: "Indira Gandhi National Open University (IGNOU)",
    text: "Computer science fundamentals, programming and databases.",
  },
  {
    icon: Briefcase,
    date: "2023 — Present",
    title: "Freelance Digital Marketer",
    org: "Self-employed",
    text: "Search engine optimisation and digital portfolios for clients, guided by traffic and ranking data.",
  },
  {
    icon: Briefcase,
    date: "2023 — Present",
    title: "Computer Tutor & Video Creator",
    org: "Independent",
    text: "Teaching computer fundamentals and producing educational video content.",
  },
];

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">{label}</p>
      <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">{title}</h2>
    </div>
  );
}

function Scene() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <Suspense fallback={null}>
      <DataScene />
    </Suspense>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}logo.jpg`}
              alt=""
              className="size-9 shrink-0 rounded-full object-cover ring-1 ring-border"
            />
            <span className="truncate font-display text-sm font-semibold">Sahil Mushtaq</span>
          </a>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Sections">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a href="#studio" className="rounded-full border border-primary/30 px-4 py-2 text-xs font-medium text-primary">Try Data Studio ↗</a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="portfolio-hero relative overflow-hidden border-b border-border">

          <div className="absolute inset-0 bg-glow" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-5 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
                <span className="size-2 rounded-full bg-teal" />
                Open to data analyst roles and freelance work
              </p>
              <h1 className="editorial-title mt-6 text-5xl leading-[1.08] sm:text-6xl lg:text-7xl">
                Hi, I’m <span className="text-primary italic">Sahil.</span><br /><span className="text-3xl sm:text-4xl lg:text-5xl">I make data make sense.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                I'm Sahil Mushtaq, a data analyst from Jammu &amp; Kashmir, India. I build clear
                dashboards and reports with Power BI, SQL, Excel and Python.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#studio">Create your dashboard <ArrowUpRight className="size-4" /></a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="#projects">View projects</a>
                </Button>
              </div>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
                {[
                  ["4", "Core tools"],
                  ["10+", "Projects built"],
                  ["2+", "Years learning"],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dd className="font-mono text-2xl font-semibold text-foreground">{value}</dd>
                    <dt className="mt-1 text-xs text-muted-foreground">{label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div
              className="h-[340px] w-full min-w-0 sm:h-[440px] lg:h-[520px]"
              role="img"
              aria-label="Animated 3D bar chart"
            >
              <Scene />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-3xl">
            <div>
              <SectionHeading label="About" title="Curious about the story behind the numbers" />
              <p className="leading-relaxed text-muted-foreground">
                I'm a BCA student at IGNOU who enjoys finding patterns in data and explaining them
                simply. My work starts with a question, moves through cleaning and analysis, and
                ends with a dashboard or report that a non-technical person can read in a minute.
              </p>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  ["Education", "BCA — IGNOU"],
                  ["Location", "J&K, India"],
                  ["Focus", "Dashboards & reporting"],
                  ["Availability", "Full-time & freelance"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-border bg-card p-4">
                    <dt className="text-xs tracking-wide text-muted-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="studio" className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading label="Made for your data" title="Turn your numbers into a story" />
          <p className="-mt-4 mb-8 max-w-2xl text-muted-foreground">No setup. No sign-up. Type your data and explore a dashboard built around the numbers that matter to you.</p>
          <DashboardStudio />
        </section>

        {/* Dashboard */}
        <section id="dashboard" className="border-y border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionHeading label="Live demo" title="A dashboard you can click through" />
            <p className="-mt-4 mb-8 max-w-2xl text-muted-foreground">
              Pick a year or region, or click a category, and every number and chart updates
              together — the way a Power BI report behaves.
            </p>
            <BiDashboard />
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading label="Skills" title="The tools I work with" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((s) => (
              <article
                key={s.name}
                className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <s.icon className="size-7 text-primary" aria-hidden />
                <h3 className="mt-5 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-y border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <SectionHeading label="Projects" title="Selected work" />
            <div className="grid gap-5 md:grid-cols-2">
              {PROJECTS.map((p) => (
                <article
                  key={p.title}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <div
                    className="flex h-36 items-end gap-2 border-b border-border bg-dotgrid px-6 pt-6"
                    aria-hidden
                  >
                    {p.bars.map((h, i) => (
                      <span
                        key={i}
                        className={
                          i === p.bars.indexOf(Math.max(...p.bars))
                            ? "flex-1 rounded-t bg-primary"
                            : "flex-1 rounded-t bg-teal/60"
                        }
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-xs text-primary">{p.tool}</p>
                    <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Journey */}
        <section id="journey" className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading label="Journey" title="Education and experience" />
          <ol className="grid gap-5 md:grid-cols-3">
            {JOURNEY.map((j) => (
              <li key={j.title} className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center justify-between">
                  <j.icon className="size-5 text-teal" aria-hidden />
                  <span className="font-mono text-xs text-muted-foreground">{j.date}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold">{j.title}</h3>
                <p className="mt-1 text-sm text-primary">{j.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{j.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border">
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-glow" aria-hidden />
            <div className="relative mx-auto max-w-6xl px-5 py-20">
              <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                    Contact
                  </p>
                  <h2 className="editorial-title mt-3 text-4xl sm:text-5xl">
                    Have a project in mind? Let’s create it together.
                  </h2>
                  <p className="mt-5 max-w-lg text-muted-foreground">
                    I'm open to data analyst roles, internships and freelance dashboard work.
                  </p>
                  <Button asChild size="lg" className="mt-8">
                    <a href={`mailto:${EMAIL}`}>
                      <Mail aria-hidden /> {EMAIL}
                    </a>
                  </Button>
                </div>
                <ul className="grid gap-3">
                  {[
                    ["LinkedIn", "https://www.linkedin.com/in/sahil-bhat-2284b7333"],
                    ["GitHub", "https://github.com/sahilbhat1"],
                    ["Telegram", "https://t.me/sahilbhat109"],
                    ["X", "https://x.com/SahilBh83419459"],
                  ].map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-sm transition-colors hover:border-primary/50"
                      >
                        {label}
                        <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                      </a>
                    </li>
                  ))}
                  <li className="flex items-center gap-2 px-1 pt-2 text-sm text-muted-foreground">
                    <MapPin className="size-4" aria-hidden /> Jammu &amp; Kashmir, India
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-muted-foreground">
          © 2026 Sahil Mushtaq. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
