const testimonials = [
  {
    quote:
      '"The termly CBC reports tell us exactly how Amani is progressing in English and Mathematics, and paying fees via M-Pesa takes less than a minute."',
    initials: 'GW',
    avatarClass: 'bg-primary-light text-primary',
    name: 'Grace Wanjiku',
    role: 'Parent of Amani Wanjiru · Grade 5 East',
  },
  {
    quote:
      '"Brian joined Grade 7 shy about science. Within two terms of hands-on lab projects, he is leading his group\'s solar irrigation prototype."',
    initials: 'DO',
    avatarClass: 'bg-primary-light text-primary',
    name: 'David Otieno',
    role: 'Parent of Brian Otieno · Grade 7 North',
  },
  {
    quote:
      '"Every facilitator has clear learner rubrics and parent communication tools in one place, so no child falls behind unnoticed."',
    initials: 'JK',
    avatarClass: 'bg-accent text-on-accent',
    name: 'Mr. Joseph Kamau',
    role: 'Senior CBC Facilitator · Upper Primary',
  },
]

function Testimonials() {
  return (
    <section className="section flex flex-col gap-xl">
      <div className="flex flex-col gap-sm max-w-prose">
        <h2 className="section-title">Trusted by Mavuno families &amp; educators</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="card p-lg flex flex-col justify-between gap-md h-full"
          >
            <p className="font-body text-body-md text-on-surface text-pretty">{item.quote}</p>
            <div className="flex items-center gap-sm pt-sm border-t border-outline">
              <div
                className={`w-10 h-10 rounded-full font-label text-label-lg flex items-center justify-center shrink-0 ${item.avatarClass}`}
              >
                {item.initials}
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-on-surface">{item.name}</span>
                <span className="font-caption text-caption text-muted">{item.role}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
