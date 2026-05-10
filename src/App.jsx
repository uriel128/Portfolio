const projects = [
  {
    name: 'Business_Management',
    description:
      'A business management platform project centered on organizing core operational workflows.',
    url: 'https://github.com/austinaohara/Business_Management',
  },
  {
    name: 'Optimus Compiler',
    description:
      'A compiler project focused on language processing concepts and systems-level problem solving.',
    url: 'https://github.com/uriel128/Optimus',
  },
  {
    name: 'Weather Data Analyzer',
    description:
      'A data-focused project for analyzing weather information and extracting practical insights.',
    url: 'https://github.com/uriel128/Weather-Data-Analyzer',
  },
]

const services = [
  'Backend Development',
  'Web Development',
  'Infrastructure Engineering',
]

function App() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(13,148,136,0.22),transparent_58%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_45%,_#f9fafb_100%)]" />
      <div className="absolute -left-16 top-28 -z-10 h-56 w-56 rounded-full bg-cyan-300/30 blur-3xl" />
      <div className="absolute right-0 top-72 -z-10 h-64 w-64 rounded-full bg-sky-300/30 blur-3xl" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 md:px-10">
        <a
          href="#top"
          className="text-lg font-semibold tracking-tight text-slate-900"
        >
          Fabian Vasquez
        </a>
        <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
          <a className="transition hover:text-slate-900" href="#about">
            About
          </a>
          <a className="transition hover:text-slate-900" href="#projects">
            Projects
          </a>
          <a className="transition hover:text-slate-900" href="#services">
            What I Can Do
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 pb-16 md:px-10">
        <section className="animate-rise rounded-3xl border border-white/70 bg-white/70 p-8 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.65)] backdrop-blur md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
            Portfolio
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Welcome
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-700 md:text-lg">
            My name is Fabian Vasquez, and I am a Farmingdale State College
            student majoring in Computer Science.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              href="https://www.linkedin.com/in/uriel-v%C3%A1squez-8ba545393/"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
            </a>
            <a
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400"
              href="https://github.com/uriel128"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub
            </a>
          </div>
        </section>

        <section
          id="about"
          className="animate-rise rounded-3xl border border-white/70 bg-white/75 p-8 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.65)] backdrop-blur md:p-10"
        >
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            About Me
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-slate-700 md:text-lg">
            I&apos;m currently focused on sharpening my backend development,
            cloud infrastructure, and software engineering skills through hands-on
            projects. I enjoy turning ideas into reliable applications and
            continuously learning modern technologies that support scalable systems.
          </p>
        </section>

        <section id="projects" className="animate-rise">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              Projects
            </h2>
            <p className="mt-2 text-base text-slate-600">
              A selection of projects from my GitHub.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.name}
                className="group rounded-2xl border border-white/70 bg-white/80 p-6 shadow-[0_16px_30px_-28px_rgba(15,23,42,0.9)] backdrop-blur transition hover:-translate-y-1 hover:shadow-[0_20px_32px_-22px_rgba(2,132,199,0.35)]"
              >
                <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {project.description}
                </p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center text-sm font-semibold text-cyan-700 transition group-hover:text-cyan-800"
                >
                  View Repository
                </a>
              </article>
            ))}
          </div>
        </section>

        <section
          id="services"
          className="animate-rise rounded-3xl border border-white/70 bg-white/80 p-8 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.65)] backdrop-blur md:p-10"
        >
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            What I Can Do
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service}
                className="rounded-xl border border-slate-200 bg-slate-50/90 p-5"
              >
                <p className="font-semibold text-slate-800">{service}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
