const services = [
  {
    number: "01",
    title: "Public Art & Cultural Policy Development",
    description:
      "We help municipalities create public art policies, cultural master plans, and arts strategies grounded in community input and best practices from comparable jurisdictions.",
  },
  {
    number: "02",
    title: "Governance Reviews & Organizational Design",
    description:
      "We assess committee structures, board governance, advisory bodies, and decision-making frameworks — then recommend practical improvements calibrated to your organization\u2019s capacity.",
  },
  {
    number: "03",
    title: "Strategic Planning",
    description:
      "We facilitate evidence-based strategic plans for nonprofits, cultural institutions, and municipal departments — from stakeholder engagement through to board-ready final documents.",
  },
  {
    number: "04",
    title: "Feasibility Studies & Business Planning",
    description:
      "We evaluate whether new cultural facilities, programs, or initiatives are viable — assessing demand, costs, governance requirements, and funding pathways.",
  },
  {
    number: "05",
    title: "Stakeholder Engagement & Community Consultation",
    description:
      "We design and facilitate inclusive engagement processes — virtual town halls, artist consultations, surveys, and focus groups — ensuring diverse voices shape the outcome.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-navy scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-widest text-gold">
          Services
        </p>
        <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-warm-white leading-tight">
          What We Do
        </h2>

        <div className="mt-16 space-y-0 divide-y divide-white/10">
          {services.map((service) => (
            <div
              key={service.number}
              className="group py-8 md:py-10 first:pt-0"
            >
              <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                <span className="md:col-span-1 text-sm font-mono text-gold/60">
                  {service.number}
                </span>
                <h3 className="md:col-span-4 font-serif text-xl md:text-2xl font-semibold text-warm-white group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="md:col-span-7 text-base text-warm-white/70 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
