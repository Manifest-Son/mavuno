const levels = [
  {
    code: 'EE1',
    color: 'bg-cbc-ee',
    title: 'Exceeding Expectations',
    caption: 'Applies concepts independently',
  },
  {
    code: 'ME1',
    color: 'bg-cbc-me',
    title: 'Meeting Expectations',
    caption: 'Consistently demonstrates skill',
  },
  {
    code: 'AE1',
    color: 'bg-cbc-ae',
    title: 'Approaching Expectations',
    caption: 'Building confidence with support',
  },
  {
    code: 'BE1',
    color: 'bg-cbc-be',
    title: 'Below Expectations',
    caption: 'Targeted facilitator coaching',
  },
]

function CbcOverview() {
  return (
    <section id="cbc-overview" className="section scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
        <div className="lg:col-span-5">
          <div className="rounded-md overflow-hidden border border-outline shadow-[0_1px_3px_rgba(0,0,0,0.06)] bg-surface">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrD0vvw9EU6xAsaBxz0RgnH3lZxRmZ9jeCRCFH4Q8c5k1wcSYplUok0JjsJaXAWrYvNE8S2N2LlOfrYTnHg0Oaq9cbUujU7AWFQ9XXDGh5kS5AZOzjhj0t0_pvoeEQwwCfgv_XF7R0jDikse7HJkMcGmBXbN_0q1JaLbSO0e1DeUvns5F2dHpB6T-Rp0RU7i-KCps7dfc0qe3jAz5Wf4HL2M8dZbGwsZIs8fpnOxyVqbrB9p8nTt"
              alt="Kenyan primary learners engaged in a hands-on CBC science and digital literacy lesson"
              className="w-full h-56 sm:h-72 md:h-[360px] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-lg">
          <div className="flex flex-col gap-sm">
            <h2 className="section-title">
              Competency Based Curriculum, built for real growth
            </h2>
            <p className="section-lead">
              Rather than memorizing for a single exam, learners build practical mastery across
              Literacy, STEM, Creative Arts, and Digital Skills. Parents receive clear, encouraging
              termly updates with actionable guidance.
            </p>
          </div>

          <div className="card p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between gap-md">
              <h3 className="font-title text-title-md text-on-surface">
                How we track CBC mastery
              </h3>
              <span className="font-caption text-caption text-muted">KICD Rubrics</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              {levels.map((level) => (
                <div
                  key={level.code}
                  className="flex items-start gap-sm p-sm rounded bg-surface-variant"
                >
                  <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface border border-outline text-on-surface font-label text-label-md shrink-0">
                    <span className={`w-2 h-2 rounded-full ${level.color}`} aria-hidden="true" />
                    {level.code}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-on-surface">
                      {level.title}
                    </span>
                    <span className="font-caption text-caption text-muted">{level.caption}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CbcOverview
