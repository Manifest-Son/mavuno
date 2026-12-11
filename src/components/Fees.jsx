const plans = [
  {
    title: 'Pre-Primary (PP1–PP2)',
    subtitle: 'Per term · Inclusive of snacks & lunch',
    price: 'KES 12,500',
    note: 'Optional transport available',
    featured: false,
  },
  {
    title: 'Primary (Grades 1–6)',
    subtitle: 'Per term · Includes CBC workbooks & lunch',
    price: 'KES 16,500',
    note: 'Installment plans supported',
    featured: true,
  },
  {
    title: 'Junior School (Grades 7–9)',
    subtitle: 'Per term · Includes STEM & coding labs',
    price: 'KES 21,000',
    note: 'Lab & assessment fees included',
    featured: false,
  },
]

function Fees() {
  return (
    <section id="fees" className="bg-primary-light/60 border-y border-outline scroll-mt-24">
      <div className="section flex flex-col gap-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div className="flex flex-col gap-sm max-w-prose">
            <h2 className="section-title">Transparent termly fees</h2>
            <p className="font-body text-body-lg text-muted text-pretty">
              All-inclusive tuition covering nutritious hot lunches, CBC learning materials, and
              co-curricular clubs. Pay securely via M-Pesa Paybill or bank transfer.
            </p>
          </div>
          <div className="inline-flex items-center gap-sm px-md py-sm rounded bg-surface border border-outline self-start">
            <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
              smartphone
            </span>
            <span className="font-label text-label-lg text-on-surface">
              M-Pesa Paybill Accepted
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.title}
              className={`p-lg flex flex-col justify-between gap-md h-full ${
                plan.featured ? 'card border-primary' : 'card'
              }`}
            >
              <header className="flex flex-col gap-xs">
                {plan.featured ? (
                  <div className="flex items-center justify-between gap-sm">
                    <h3 className="font-title text-title-md text-on-surface">{plan.title}</h3>
                    <span className="px-sm py-xs rounded-full bg-accent text-on-accent font-label text-label-md">
                      Popular
                    </span>
                  </div>
                ) : (
                  <h3 className="font-title text-title-md text-on-surface">{plan.title}</h3>
                )}
                <p className="font-body text-body-md text-muted">{plan.subtitle}</p>
              </header>
              <p className="font-headline text-headline-lg text-primary tabular-nums">
                {plan.price}
              </p>
              <footer className="pt-sm border-t border-outline flex flex-wrap items-center justify-between gap-sm">
                <span className="font-caption text-caption text-muted">{plan.note}</span>
                <a
                  href="../parent-registration/ParentRegistration.html"
                  className="font-label text-label-lg text-primary hover:text-primary-dark"
                >
                  Apply →
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Fees
