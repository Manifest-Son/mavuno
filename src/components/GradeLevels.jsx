const grades = [
  {
    icon: 'child_care',
    title: 'Pre-Primary (PP1–PP2)',
    body: 'Ages 4–5. Play-based language, early numeracy, psychomotor, and creative activities.',
    tag: 'Early Years Foundation',
  },
  {
    icon: 'menu_book',
    title: 'Lower Primary (Grades 1–3)',
    body: 'Ages 6–8. English, Kiswahili, mathematics, environmental studies, and guided reading.',
    tag: 'Core Literacy & Numeracy',
  },
  {
    icon: 'science',
    title: 'Upper Primary (Grades 4–6)',
    body: 'Ages 9–11. Science & technology, agriculture, social studies, and KPSEA preparation.',
    tag: 'Inquiry & Projects',
  },
  {
    icon: 'biotech',
    title: 'Junior School (Grades 7–9)',
    body: 'Ages 12–14. Integrated science, pre-technical studies, coding labs, and career pathways.',
    tag: 'STEM & Pathways',
  },
]

function GradeLevels() {
  return (
    <section id="grade-levels" className="bg-surface border-y border-outline scroll-mt-24">
      <div className="section flex flex-col gap-xl">
        <div className="flex flex-col gap-sm max-w-prose">
          <h2 className="section-title">Grade levels offered</h2>
          <p className="font-body text-body-lg text-muted text-pretty">
            Structured stages designed around each learner&apos;s developmental milestones under the
            Kenyan CBC framework.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {grades.map((grade) => (
            <article
              key={grade.title}
              className="card p-lg flex flex-col justify-between gap-md h-full"
            >
              <div className="flex flex-col gap-sm">
                <div className="w-10 h-10 rounded bg-primary-light text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    {grade.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-on-surface">{grade.title}</h3>
                <p className="font-body text-body-md text-muted text-pretty">{grade.body}</p>
              </div>
              <span className="font-label text-label-md text-primary">{grade.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GradeLevels
