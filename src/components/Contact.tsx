export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-warm-white-dark scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-gold">
              Contact
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-navy leading-tight">
              Let&apos;s discuss your project.
            </h2>
            <p className="mt-6 text-base text-text-light leading-relaxed">
              Whether you&apos;re developing a cultural policy, planning a
              governance review, or starting a strategic planning process, we&apos;d
              welcome the opportunity to learn about your work.
            </p>

            <div className="mt-10 space-y-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-text-light mb-1">
                  Email
                </p>
                <a
                  href="mailto:info@mnconsultingpartners.ca"
                  className="text-navy font-medium hover:text-gold transition-colors"
                >
                  info@mnconsultingpartners.ca
                </a>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-text-light mb-1">
                  Phone
                </p>
                <a
                  href="tel:+14163156352"
                  className="text-navy font-medium hover:text-gold transition-colors"
                >
                  416-315-6352
                </a>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-text-light mb-1">
                  Location
                </p>
                <p className="text-navy font-medium">
                  Pickering, Ontario
                  <span className="block text-sm text-text-light font-normal mt-0.5">
                    Serving clients across Canada
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div>
            <form
              action="https://formspree.io/f/placeholder"
              method="POST"
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-medium uppercase tracking-widest text-text-light mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full border border-navy/10 bg-warm-white rounded-md px-4 py-3 text-sm text-navy placeholder:text-text-light/50 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium uppercase tracking-widest text-text-light mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full border border-navy/10 bg-warm-white rounded-md px-4 py-3 text-sm text-navy placeholder:text-text-light/50 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium uppercase tracking-widest text-text-light mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full border border-navy/10 bg-warm-white rounded-md px-4 py-3 text-sm text-navy placeholder:text-text-light/50 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-colors resize-none"
                  placeholder="Tell us about your project"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center px-6 py-3 bg-navy text-warm-white text-sm font-medium rounded-md hover:bg-navy-light transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
