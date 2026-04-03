export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-widest text-gold">
            Who We Are
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-navy leading-tight">
            Two principals. No junior staff.
            <br />
            Every engagement led directly by both.
          </h2>
          <p className="mt-6 text-base text-text-light leading-relaxed">
            We formed MN Consulting Partners because the best policy work
            happens when cultural fluency meets analytical discipline. Every
            engagement is led directly by both principals.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Natasha */}
          <div className="group">
            <div className="w-12 h-px bg-gold mb-6 transition-all group-hover:w-20" />
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Natasha Bozorgi
            </h3>
            <p className="mt-1 text-sm font-medium text-gold">
              MA — Arts, Culture & Stakeholder Engagement
            </p>
            <p className="mt-4 text-base text-text leading-relaxed">
              Natasha brings deep cultural sector fluency, editorial precision,
              and rigorous research methodology to every engagement. Her
              background spans the Art Gallery of Ontario, Penguin Random House
              Canada, HarperCollins Canada, Second Story Press, and LexisNexis
              Canada.
            </p>
            <p className="mt-4 text-base text-text leading-relaxed">
              She holds an MA in Literatures of Modernity and a Certificate in
              Publishing from Toronto Metropolitan University. Having lived in
              five countries — Egypt, India, the United States, Singapore, and
              Canada — she brings a genuinely cross-cultural perspective to
              stakeholder engagement and community consultation.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Cultural Policy",
                "Stakeholder Engagement",
                "Research & Analysis",
                "Cross-Cultural Fluency",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-navy/60 border border-navy/10 rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Michelle */}
          <div className="group">
            <div className="w-12 h-px bg-gold mb-6 transition-all group-hover:w-20" />
            <h3 className="font-serif text-2xl font-semibold text-navy">
              Michelle Nguyen
            </h3>
            <p className="mt-1 text-sm font-medium text-gold">
              BBA (Hons) — Strategy, Governance & Policy Design
            </p>
            <p className="mt-4 text-base text-text leading-relaxed">
              Michelle brings over 15 years of experience in strategy,
              organizational design, and governance from senior roles at Mercer,
              Royal Bank of Canada, and AGF Investments. She specializes in
              governance architecture, cost benchmarking, implementation
              roadmaps, and financial modeling.
            </p>
            <p className="mt-4 text-base text-text leading-relaxed">
              She holds a BBA Honours from Simon Fraser University&apos;s Beedie
              School of Business. Her corporate strategy background brings
              analytical rigor and practical implementation discipline to every
              engagement.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Governance Design",
                "Strategic Planning",
                "Financial Modeling",
                "Implementation",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-navy/60 border border-navy/10 rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
