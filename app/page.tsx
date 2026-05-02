export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI-Powered Bias Detection
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Scan Job Posts for{" "}
          <span className="text-[#58a6ff]">Unconscious Bias</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Instantly detect gendered language, age bias, and cultural assumptions in your job descriptions. Get neutral, inclusive alternatives that attract a wider talent pool.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $12/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for free trial &middot; Cancel anytime</p>

        {/* Demo preview */}
        <div className="mt-14 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-4">Example Analysis</p>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-red-400 flex-shrink-0"></span>
              <div>
                <p className="text-sm text-white">"rockstar developer" <span className="text-red-400">— masculine-coded</span></p>
                <p className="text-xs text-[#8b949e]">Suggest: "skilled developer" or "experienced engineer"</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-yellow-400 flex-shrink-0"></span>
              <div>
                <p className="text-sm text-white">"recent graduate" <span className="text-yellow-400">— age-coded</span></p>
                <p className="text-xs text-[#8b949e]">Suggest: "entry-level candidate" or "0–2 years experience"</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-2 h-2 rounded-full bg-orange-400 flex-shrink-0"></span>
              <div>
                <p className="text-sm text-white">"native English speaker" <span className="text-orange-400">— cultural assumption</span></p>
                <p className="text-xs text-[#8b949e]">Suggest: "fluent in English" or "strong written communication"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="border-t border-[#21262d] bg-[#0d1117]">
        <div className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-2xl font-bold text-[#58a6ff] mb-1">200+</p>
            <p className="text-sm text-[#8b949e]">Bias patterns detected across gender, age, and culture</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#58a6ff] mb-1">Real-time</p>
            <p className="text-sm text-[#8b949e]">Instant analysis as you paste or type your job description</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#58a6ff] mb-1">Actionable</p>
            <p className="text-sm text-[#8b949e]">Specific neutral alternatives for every flagged phrase</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$12</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Unlimited job description scans</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> 200+ bias pattern database</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Inclusive language suggestions</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Exportable bias reports (PDF)</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">&#10003;</span> Team sharing (up to 10 seats)</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#21262d] pb-6">
            <p className="font-semibold text-white mb-2">How does the bias detection work?</p>
            <p className="text-sm text-[#8b949e]">Our AI engine cross-references your job description against a curated database of 200+ bias patterns — including masculine-coded words, age-related phrases, and cultural assumptions — then suggests neutral alternatives backed by inclusive hiring research.</p>
          </div>
          <div className="border-b border-[#21262d] pb-6">
            <p className="font-semibold text-white mb-2">Who is BiasCheck designed for?</p>
            <p className="text-sm text-[#8b949e]">HR managers and recruiters at companies with 50+ employees who want to attract diverse candidates and reduce unconscious bias in their hiring pipeline without a lengthy DEI audit process.</p>
          </div>
          <div className="pb-6">
            <p className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</p>
            <p className="text-sm text-[#8b949e]">Yes. Cancel anytime from your account dashboard with no penalties or hidden fees. Your access continues until the end of the billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#8b949e]">
        &copy; {new Date().getFullYear()} BiasCheck. Built for inclusive hiring.
      </footer>
    </main>
  );
}
