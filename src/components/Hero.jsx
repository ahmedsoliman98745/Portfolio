import { ArrowRight, Download, MapPin } from 'lucide-react'
import { hero, site, ui } from '../data.js'

export default function Hero() {
  const { profile } = hero

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      {/* Soft accent glow in the background; purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-100/70 blur-3xl dark:bg-teal-500/10"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            <MapPin
              className="h-4 w-4 text-teal-700 dark:text-teal-400"
              aria-hidden="true"
            />
            {site.location}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl xl:text-7xl dark:text-slate-50"
          >
            {site.name}
          </h1>

          <p className="mt-4 text-xl font-semibold text-teal-700 sm:text-2xl dark:text-teal-400">
            {site.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
            {hero.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={hero.primaryCta.href}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 sm:w-auto dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryCta.href}
              className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:w-auto dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            >
              {hero.secondaryCta.label}
            </a>

            <a
              href={hero.cvCta.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${hero.cvCta.label} (${ui.opensInNewTab})`}
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:w-auto dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {hero.cvCta.label}
            </a>
          </div>
        </div>

        {/* Profile photo area. Set hero.profile.image in data.js to replace the monogram. */}
        <div className="relative mx-auto w-full max-w-xs lg:max-w-sm">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] bg-teal-600/10 dark:bg-teal-400/10"
          />

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.imageAlt}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                aria-hidden="true"
                className="bg-dot-grid relative flex h-full w-full items-center justify-center"
              >
                <div className="absolute left-6 top-6 h-10 w-10 rounded-tl-xl border-l-2 border-t-2 border-teal-600/60 dark:border-teal-400/60" />
                <div className="absolute bottom-6 right-6 h-10 w-10 rounded-br-xl border-b-2 border-r-2 border-teal-600/60 dark:border-teal-400/60" />
                <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-teal-700 text-4xl font-extrabold tracking-tight text-white shadow-lg shadow-teal-700/20 dark:bg-teal-400 dark:text-slate-950 dark:shadow-teal-400/10">
                  {profile.initials}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
