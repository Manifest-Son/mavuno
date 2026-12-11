const steps = [
  {
    num: 1,
    numClass: 'bg-primary text-on-primary',
    icon: 'person_add',
    title: 'Register',
    body: 'Create your parent account with phone & OTP.',
  },
  {
    num: 2,
    numClass: 'bg-primary text-on-primary',
    icon: 'edit_document',
    title: 'Apply',
    body: 'Submit learner details, birth certificate & grade.',
  },
  {
    num: 3,
    numClass: 'bg-primary text-on-primary',
    icon: 'task_alt',
    title: 'Get accepted',
    body: 'Receive admission decision & placement letter.',
  },
  {
    num: 4,
    numClass: 'bg-accent text-on-accent',
    icon: 'payments',
    title: 'Pay',
    body: 'Settle term fees seamlessly via M-Pesa STK push.',
  },
  {
    num: 5,
    numClass: 'bg-primary text-on-primary',
    icon: 'school',
    title: 'Learn',
    body: 'Join class and track CBC progress every week.',
  },
]

function Admissions() {
  return (
    <section id="admissions" className="section scroll-mt-24 flex flex-col gap-xl">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
        <div className="flex flex-col gap-sm max-w-prose">
          <h2 className="section-title">Simple 5-step admissions</h2>
          <p className="font-body text-body-lg text-muted text-pretty">
            Complete your child&apos;s application online in minutes and track every stage from your
            Parent Portal.
          </p>
        </div>
        <a
          href="../parent-registration/ParentRegistration.html"
          className="btn-primary self-start"
        >
          Start Registration
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-md items-stretch">
        {steps.map((step) => (
          <div
            key={step.num}
            className="card p-md flex flex-col gap-sm"
          >
            <div className="flex items-center justify-between">
              <span
                className={`w-8 h-8 rounded-full font-label text-label-lg flex items-center justify-center tabular-nums ${step.numClass}`}
              >
                {step.num}
              </span>
              <span className="material-symbols-outlined text-[20px] text-primary" aria-hidden="true">
                {step.icon}
              </span>
            </div>
            <h3 className="font-title text-title-md text-on-surface">{step.title}</h3>
            <p className="font-body text-body-md text-muted">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Admissions
