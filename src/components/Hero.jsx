function Hero() {
  return (
    <section className="bg-surface border-b border-outline">
      <div className="section grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
        <div className="lg:col-span-6 flex flex-col items-start gap-lg">
          <div className="inline-flex items-center gap-sm px-md py-xs rounded-full bg-primary-light border border-primary/20 text-on-primary-light">
            <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">
              verified
            </span>
            <span className="font-label text-label-md text-primary">
              Accredited by the Ministry of Education · Kenya
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Growing every learner
          </h1>

          <p className="section-lead">
            Mavuno School nurtures curious, confident Kenyan learners from PP1 through Grade 9.
            With Competency Based Curriculum (CBC) mastery tracking, dedicated facilitators, and
            seamless M-Pesa parent portals, every child&apos;s harvest of potential is supported.
          </p>

          <div className="flex flex-wrap items-center gap-md pt-xs">
            <a href="../parent-registration/ParentRegistration.html" className="btn-primary">
              Apply Now
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
            <a href="../login/Login.html" className="btn-secondary">
              Parent Login
            </a>
          </div>

          <div className="grid grid-cols-3 gap-md md:gap-lg pt-md border-t border-outline w-full">
            <div className="flex flex-col">
              <span className="font-headline text-headline-md text-primary tabular-nums">98%</span>
              <span className="font-caption text-caption text-muted">
                KPSEA transition readiness
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-headline-md text-primary tabular-nums">1:18</span>
              <span className="font-caption text-caption text-muted">
                Facilitator-to-learner ratio
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                PP1–G9
              </span>
              <span className="font-caption text-caption text-muted">Full CBC pathway</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-lg overflow-hidden border border-outline shadow-[0_1px_3px_rgba(0,0,0,0.06)] bg-surface-variant">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrAeSJWXld8QjZUPOL3anNl58vWSKyK8eAdAD2pkXvKMVIrXNvIfe7YsX1ewjkf_FFaDqJd7Ix0a2GMdTk6DSck_ElzkSb8focX-C1D0g5atLlRwqF0073rY1RHL-MvE6kWZ0Tbd1_L2wOOehCOrIi_wFydGjKhby0QIwDU8QtTYfoYIizFT01b-lqoq79y02QEsAQMB7NR7xolx5-IzFOoMrzyDLJ3tU6zepeq9g-zUZdAhy9k"
              alt="Mavuno School learners in forest green and gold uniforms collaborating in the sunlit Nairobi campus courtyard"
              className="w-full h-64 sm:h-80 md:h-[420px] object-cover"
            />
            <div className="p-md bg-surface border-t border-outline flex flex-wrap items-center justify-between gap-md">
              <div className="flex items-center gap-sm">
                <span className="w-8 h-8 rounded-full bg-accent text-on-accent flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    calendar_month
                  </span>
                </span>
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">
                    2026 Admissions Open
                  </span>
                  <span className="font-caption text-caption text-muted">
                    Term 1 &amp; mid-year transfers welcome
                  </span>
                </div>
              </div>
              <span className="px-sm py-xs rounded-full bg-primary-light text-primary font-label text-label-md">
                Nairobi Campus
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
