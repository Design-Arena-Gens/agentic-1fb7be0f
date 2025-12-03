import Link from 'next/link';

const projects = [
  {
    title: 'Aurora UI Kit',
    description:
      'Component system built with React, Tailwind, and Storybook, enabling teams to ship consistent experiences across web and mobile.',
    impact: '60% reduction in UI QA churn and faster onboarding for new squads.',
    stack: ['React', 'TailwindCSS', 'Storybook', 'Chromatic']
  },
  {
    title: 'Pathway Analytics Dashboard',
    description:
      'Crafted an Angular micro-frontend that visualizes customer journeys with streaming data and advanced filtering.',
    impact: 'Improved product analytics adoption by 4x while keeping Lighthouse scores above 95.',
    stack: ['Angular', 'RxJS', 'd3.js', 'Nx']
  },
  {
    title: 'Velocity Design Ops',
    description:
      'Automated handoff from Figma to production-ready components with lint-integrated design tokens and accessibility checks.',
    impact: 'Cut release cycle time by 30% and ensured WCAG AA compliance across the suite.',
    stack: ['React', 'TypeScript', 'Figma Tokens', 'Playwright']
  }
];

const experience = [
  {
    role: 'Senior Frontend Engineer',
    company: 'Lumiwave',
    period: '2023 — Present',
    highlights: [
      'Led migration of flagship analytics suite from AngularJS to React 18 with shared component library.',
      'Partnered with design to build motion system using Framer Motion and CSS variables for theming.',
      'Mentored a pod of 4 engineers on testing strategy, accessibility, and performance budgets.'
    ]
  },
  {
    role: 'Frontend Engineer',
    company: 'Northwind Labs',
    period: '2021 — 2023',
    highlights: [
      'Delivered Angular-based customer insights console utilizing Nx for scalable monorepo workflows.',
      'Implemented CI pipelines with automated Lighthouse, Axe, and Jest gates for every PR.',
      'Collaborated with backend teams to define GraphQL schemas and efficient caching strategies.'
    ]
  }
];

const articles = [
  {
    title: 'Balancing React Server Components with Micro-Frontends',
    href: '#',
    outlet: 'dev.to'
  },
  {
    title: 'Storybook-Driven Angular Development for Distributed Teams',
    href: '#',
    outlet: 'Medium'
  },
  {
    title: 'Checklist: Performance Budgets That Survive Real Roadmaps',
    href: '#',
    outlet: 'Personal Blog'
  }
];

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 pb-24 pt-24 sm:px-10">
      <div className="absolute left-1/2 top-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />

      <header className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1 text-sm text-primary/90">
            Frontend Engineer · 3 Years Designing Delightful Interfaces
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl lg:text-6xl">
            Ava Lee builds high-impact web products with React, Angular, and design systems that scale.
          </h1>
          <p className="text-lg text-slate-300 md:text-xl">
            I deliver performant, accessible, and resilient interfaces that help teams ship faster. From
            greenfield prototypes to migrating legacy Angular apps, I meet users where they are and
            guide product toward measurable outcomes.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white shadow-highlight transition hover:bg-primary/90"
              href="mailto:hello@avaleedev.com"
            >
              Let&apos;s Collaborate
            </Link>
            <Link
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-white/40 hover:text-white"
              href="/resume.pdf"
            >
              Download Résumé
            </Link>
          </div>
        </div>
        <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-slate-900/60 p-6 backdrop-blur">
          <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Core Toolkit</span>
          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            {['React 18', 'Next.js', 'Angular 17', 'TypeScript', 'TailwindCSS', 'RxJS', 'Jest', 'Playwright'].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <h2 className="section-heading mb-3">What I Bring</h2>
          <p className="text-slate-300">
            I specialize in bridging the best of React and Angular ecosystems to deliver cohesive experiences.
            Whether composing server-rendered React surfaces with RSC and Suspense or optimizing Angular modules
            with Zone-less change detection, my focus stays on resilient architecture and inclusive design.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-300">
            <li>Design systems stewardship with Storybook and design token pipelines.</li>
            <li>Frontend performance budgets, bundle analysis, and Core Web Vitals monitoring.</li>
            <li>Accessibility-first development with Axe tooling and semantic reviews.</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="section-heading mb-3">Impact Snapshot</h2>
          <dl className="grid grid-cols-1 gap-4 text-slate-200 sm:grid-cols-2">
            <div>
              <dd className="text-4xl font-semibold text-primary">95+</dd>
              <dt className="text-sm text-slate-400">Lighthouse scores maintained on enterprise dashboards</dt>
            </div>
            <div>
              <dd className="text-4xl font-semibold text-secondary">30%</dd>
              <dt className="text-sm text-slate-400">Release cycle reduction via automated test + design ops</dt>
            </div>
            <div>
              <dd className="text-4xl font-semibold text-primary">4x</dd>
              <dt className="text-sm text-slate-400">Increase in analytics adoption post Angular micro-frontend launch</dt>
            </div>
            <div>
              <dd className="text-4xl font-semibold text-secondary">0</dd>
              <dt className="text-sm text-slate-400">Accessibility regressions shipped over the last 12 months</dt>
            </div>
          </dl>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="section-heading">Selected Projects</h2>
          <Link className="text-sm font-medium text-primary hover:text-primary/80" href="#">
            View full case studies →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="card flex flex-col gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-100">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{project.description}</p>
              </div>
              <p className="text-sm text-slate-400">{project.impact}</p>
              <div className="mt-auto flex flex-wrap gap-2 text-xs text-slate-400">
                {project.stack.map((tool) => (
                  <span key={tool} className="rounded-full border border-white/10 px-3 py-1">
                    {tool}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card space-y-6">
          <h2 className="section-heading">Experience</h2>
          <ol className="space-y-6">
            {experience.map((item) => (
              <li key={item.role} className="relative pl-6">
                <span className="absolute left-0 top-1 h-2 w-2 rounded-full bg-primary" />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-lg font-medium text-slate-100">{item.role}</p>
                    <p className="text-sm text-slate-400">{item.company}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wide text-slate-500">{item.period}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        <div className="card space-y-5">
          <h2 className="section-heading">Writing & Speaking</h2>
          <ul className="space-y-4">
            {articles.map((article) => (
              <li key={article.title}>
                <Link className="group inline-flex flex-col" href={article.href}>
                  <span className="text-base font-medium text-slate-100 group-hover:text-primary">
                    {article.title}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-slate-500">{article.outlet}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            Currently exploring hybrid rendering strategies that blend React Server Components with Angular
            micro-frontends for unified developer experience.
          </div>
        </div>
      </section>

      <footer className="flex flex-col items-center gap-4 text-center text-sm text-slate-400">
        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-300">
          <Link className="hover:text-primary" href="https://github.com/avaleedev">
            GitHub
          </Link>
          <Link className="hover:text-primary" href="https://www.linkedin.com/in/avaleedev">
            LinkedIn
          </Link>
          <Link className="hover:text-primary" href="https://dribbble.com/avaleedev">
            Dribbble
          </Link>
          <Link className="hover:text-primary" href="mailto:hello@avaleedev.com">
            Email
          </Link>
        </div>
        <p>© {new Date().getFullYear()} Ava Lee. Crafted with React & Angular sensibilities.</p>
      </footer>
    </main>
  );
}
