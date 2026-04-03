const principles = [
  {
    heading: "Research before recommendations",
    body: "We don\u2019t arrive with templates. Every engagement starts with understanding your context \u2014 your community, your constraints, your organizational culture.",
  },
  {
    heading: "Both principals on every project",
    body: "No handoff to junior staff. The consultants who conduct the research write the policy. You get senior attention from start to finish.",
  },
  {
    heading: "Virtual delivery, national reach",
    body: "We work with clients across Canada via video conference, keeping overhead low and passing savings to you. Geography is not a barrier to good work.",
  },
  {
    heading: "Built to implement, not just to read",
    body: "Every deliverable includes governance structures, funding models, and phased implementation roadmaps. We write documents that lead to action.",
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-gold">
            Our Approach
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-navy leading-tight">
            How We Work
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-x-16 gap-y-12">
          {principles.map((principle, i) => (
            <div key={i} className="relative pl-8">
              <div className="absolute left-0 top-1 w-px h-full bg-gold/30" />
              <h3 className="font-serif text-lg font-semibold text-navy">
                {principle.heading}
              </h3>
              <p className="mt-3 text-base text-text-light leading-relaxed">
                {principle.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
