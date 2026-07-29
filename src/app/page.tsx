const services = [
  {
    title: "Culinary Leadership",
    description:
      "Practical leadership for high-volume kitchens, corporate dining, catering, and foodservice teams.",
  },
  {
    title: "Menu & Recipe Development",
    description:
      "Menus designed around flavor, consistency, food cost, production capacity, and guest experience.",
  },
  {
    title: "Catering Strategy",
    description:
      "Event planning, package development, kitchen execution, and profitable catering operations.",
  },
  {
    title: "Foodservice Innovation",
    description:
      "Combining culinary experience with technology through iBirdOS, iBirdChef, and ANS Corporation.",
  },
];

const highlights = [
  "16+ years in culinary and foodservice operations",
  "Corporate dining and high-volume kitchen leadership",
  "Menu engineering, recipe costing, and event execution",
  "Founder building modern foodservice technology",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="text-lg font-semibold tracking-[0.22em]">
              CHEF SIMBU
            </span>
            <span className="mt-1 text-xs tracking-[0.2em] text-white/50">
              SILAMBARASAN SELVARASU
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a className="transition hover:text-white" href="#about">
              About
            </a>
            <a className="transition hover:text-white" href="#expertise">
              Expertise
            </a>
            <a className="transition hover:text-white" href="#ventures">
              Ventures
            </a>
            <a className="transition hover:text-white" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,154,86,0.18),transparent_38%)]" />

        <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.25fr_0.75fr] lg:px-10">
          <div>
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a968]">
              Culinary Leadership · Foodservice Operations · Innovation
            </p>

            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] tracking-[-0.05em] sm:text-6xl lg:text-8xl">
              Building better food experiences and stronger operations.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65 sm:text-xl">
              Chef Simbu is a Seattle-based culinary leader, foodservice
              operator, and technology founder focused on profitable menus,
              disciplined execution, and memorable guest experiences.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#expertise"
                className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#d5a968] px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#e2bd83]"
              >
                Explore My Work
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-white/50 hover:bg-white/5"
              >
                Start a Conversation
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur">
              <div className="aspect-[4/5] rounded-[1.5rem] border border-white/10 bg-[linear-gradient(145deg,#26211b,#111111_58%,#080808)] p-8">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.25em] text-[#d5a968]">
                      Chef · Operator · Founder
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#d5a968]" />
                  </div>

                  <div>
                    <p className="text-5xl font-semibold tracking-[-0.05em]">
                      CS
                    </p>
                    <div className="mt-6 h-px bg-white/15" />
                    <p className="mt-6 text-sm leading-6 text-white/55">
                      A premium personal platform for culinary leadership,
                      menu strategy, consulting, and foodservice innovation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 p-5">
                  <p className="text-3xl font-semibold">16+</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/45">
                    Years Experience
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 p-5">
                  <p className="text-3xl font-semibold">360°</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/45">
                    Operator Mindset
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-y border-white/10 bg-[#0d0d0e]"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a968]">
              About Chef Simbu
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Culinary knowledge shaped by real operations.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-white/65">
              Silambarasan Selvarasu brings together culinary craft,
              operational discipline, financial awareness, and technology. His
              work is centered on helping foodservice teams deliver consistent
              quality while protecting labor, food cost, and profitability.
            </p>

            <ul className="mt-8 space-y-4">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-4 border-b border-white/10 pb-4 text-sm text-white/75"
                >
                  <span className="text-[#d5a968]">◆</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="expertise">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a968]">
            Areas of Expertise
          </p>

          <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              Strategy that works from the executive office to the kitchen.
            </h2>

            <p className="max-w-md text-sm leading-7 text-white/50">
              Every engagement is grounded in practical execution, measurable
              outcomes, and respect for the people doing the work.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="group rounded-[1.75rem] border border-white/10 bg-white/[0.025] p-8 transition hover:-translate-y-1 hover:border-[#d5a968]/40 hover:bg-white/[0.045]"
              >
                <span className="text-xs font-semibold tracking-[0.24em] text-[#d5a968]">
                  0{index + 1}
                </span>

                <h3 className="mt-10 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-xl leading-7 text-white/55">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="ventures"
        className="border-y border-white/10 bg-[#0d0d0e]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a968]">
            Founder Ventures
          </p>

          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
            Extending culinary leadership through business and technology.
          </h2>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {[
              {
                name: "iBirdChef",
                text: "Catering, culinary services, menu development, and memorable food experiences.",
              },
              {
                name: "iBirdOS",
                text: "A restaurant and catering profit operating system built around real foodservice workflows.",
              },
              {
                name: "ANS Corporation",
                text: "The parent company supporting technology, professional services, and business growth.",
              },
            ].map((venture) => (
              <article
                key={venture.name}
                className="rounded-[1.75rem] border border-white/10 p-8"
              >
                <h3 className="text-2xl font-semibold">{venture.name}</h3>
                <p className="mt-4 leading-7 text-white/55">{venture.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="rounded-[2rem] border border-[#d5a968]/25 bg-[linear-gradient(135deg,rgba(213,169,104,0.12),rgba(255,255,255,0.02))] px-8 py-14 sm:px-12">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d5a968]">
              Work With Chef Simbu
            </p>

            <div className="mt-5 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div>
                <h2 className="max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                  Let&apos;s build something exceptional.
                </h2>

                <p className="mt-5 max-w-2xl leading-7 text-white/60">
                  Available for culinary leadership conversations, menu and
                  operations consulting, foodservice innovation, and selected
                  business collaborations.
                </p>
              </div>

              <a
                href="#"
                className="inline-flex min-h-13 shrink-0 items-center justify-center rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-[#d5a968]"
              >
                Contact Details Coming Soon
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-8 text-xs text-white/40 sm:flex-row lg:px-10">
          <p>© 2026 Chef Simbu. All rights reserved.</p>
          <p>A personal brand of Silambarasan Selvarasu.</p>
        </div>
      </footer>
    </main>
  );
}