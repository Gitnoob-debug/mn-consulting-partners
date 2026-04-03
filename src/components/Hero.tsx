export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-16">
      {/* Subtle geometric accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 border border-navy rounded-full" />
        <div className="absolute top-40 right-40 w-96 h-96 border border-navy rounded-full" />
        <div className="absolute top-60 right-10 w-48 h-48 border border-navy rounded-full" />
      </div>

      <div className="mx-auto max-w-6xl px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-navy leading-tight tracking-tight">
            Policy. Strategy.
            <br />
            Governance.
          </h1>
          <p className="mt-4 text-lg md:text-xl text-text-light leading-relaxed max-w-2xl">
            Built for the organizations that shape communities.
          </p>

          <div className="mt-8 w-12 h-px bg-gold" />

          <p className="mt-8 text-base md:text-lg text-text leading-relaxed max-w-2xl">
            We help municipalities, cultural institutions, and nonprofits design
            the strategies, policies, and governance frameworks that make their
            work sustainable.
          </p>

          <a
            href="#services"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-navy border-b border-navy/30 pb-1 transition-colors hover:border-gold hover:text-navy-light"
          >
            See Our Work
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
