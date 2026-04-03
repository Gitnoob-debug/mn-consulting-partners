export default function Footer() {
  return (
    <footer className="bg-navy-dark py-12">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="font-serif text-lg font-bold text-warm-white tracking-tight">
              MN<span className="text-gold">.</span>
            </p>
            <p className="mt-2 text-sm text-warm-white/50">
              &copy; {new Date().getFullYear()} MN Consulting Partners
            </p>
          </div>
          <div className="text-sm text-warm-white/50 md:text-right">
            <p>Woman-owned Canadian business</p>
            <p className="mt-1">Pickering, Ontario</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
