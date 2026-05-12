export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-orange-500/10 bg-black/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-black font-black text-xl">
              H
            </div>

            <h1 className="text-2xl font-black tracking-tight">
              HAMMER<span className="text-orange-500">FLOW</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
            <a href="#" className="hover:text-orange-500 transition-all">
              Features
            </a>

            <a href="#" className="hover:text-orange-500 transition-all">
              Pricing
            </a>

            <a href="#" className="hover:text-orange-500 transition-all">
              Contact
            </a>

            <button className="bg-orange-500 hover:bg-orange-400 text-black px-5 py-3 rounded-xl font-bold transition-all">
              FREE TRIAL
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,115,0,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,115,0,0.08)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />

        <div className="relative max-w-7xl mx-auto px-6 py-28">

          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 border border-orange-500/30 rounded-full px-4 py-2 text-sm text-orange-400 mb-8 bg-orange-500/10">
              BUILT FOR UK TRADES
            </div>

            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight">
              STOP
              <br />
              MISSING
              <br />
              <span className="text-orange-500">
                JOBS.
              </span>
            </h1>

            <p className="mt-8 text-xl text-zinc-300 max-w-2xl leading-relaxed">
              AI office staff for trades businesses.
              We answer calls, automate bookings,
              chase invoices and help you get paid faster.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-orange-500 hover:bg-orange-400 text-black font-black px-8 py-5 rounded-2xl text-lg transition-all">
                START FREE TRIAL
              </button>

              <button className="border border-zinc-700 hover:border-orange-500 px-8 py-5 rounded-2xl text-lg transition-all">
                BOOK DEMO
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center max-w-3xl mx-auto">
          <p className="text-orange-500 font-bold tracking-widest uppercase">
            WHAT WE DO
          </p>

          <h2 className="text-5xl font-black mt-4">
            YOUR AI-POWERED
            <span className="text-orange-500">
              {" "}ENGINE ROOM
            </span>
          </h2>

          <p className="text-zinc-400 text-xl mt-6">
            HammerFlow automates the back office so you can stay focused on the tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">

          {[
            "AI Receptionist",
            "Automated Bookings",
            "Deposit Collection",
            "Invoice Chasing",
            "CRM Integrations",
            "MTD Compliance"
          ].map((feature) => (

            <div
              key={feature}
              className="border border-zinc-800 bg-zinc-950 rounded-3xl p-8 hover:border-orange-500/40 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-500 text-black flex items-center justify-center font-black text-xl">
                HF
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {feature}
              </h3>

              <p className="text-zinc-400 mt-4 leading-relaxed">
                Built to help trades businesses save time and win more jobs.
              </p>
            </div>

          ))}

        </div>
      </section>

      {/* PRICING */}
      <section className="bg-zinc-950 border-y border-orange-500/10">

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="text-center">
            <p className="text-orange-500 font-bold tracking-widest uppercase">
              SIMPLE PRICING
            </p>

            <h2 className="text-5xl font-black mt-4">
              BUILT TO SCALE
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mt-16">

            {/* SPARK */}
            <div className="border border-zinc-800 rounded-3xl p-8 bg-black">

              <p className="text-orange-500 font-bold uppercase tracking-widest">
                The Spark
              </p>

              <h3 className="text-5xl font-black mt-4">
                £97
              </h3>

              <p className="text-zinc-400 mt-2">
                Perfect for sole traders.
              </p>

              <ul className="space-y-4 mt-8 text-zinc-300">
                <li>✔ AI receptionist</li>
                <li>✔ Lead capture</li>
                <li>✔ Missed-call text back</li>
                <li>✔ Basic automations</li>
              </ul>

            </div>

            {/* FORGE */}
            <div className="border-2 border-orange-500 rounded-3xl p-8 bg-black shadow-2xl shadow-orange-500/10">

              <p className="text-orange-500 font-bold uppercase tracking-widest">
                The Forge
              </p>

              <h3 className="text-5xl font-black mt-4">
                £249
              </h3>

              <p className="text-zinc-400 mt-2">
                For growing trade businesses.
              </p>

              <ul className="space-y-4 mt-8 text-zinc-300">
                <li>✔ Everything in Spark</li>
                <li>✔ Automated bookings</li>
                <li>✔ Deposits & invoicing</li>
                <li>✔ CRM integrations</li>
                <li>✔ Review requests</li>
                <li>✔ MTD workflows</li>
              </ul>

            </div>

            {/* TITAN */}
            <div className="border border-zinc-800 rounded-3xl p-8 bg-black">

              <p className="text-orange-500 font-bold uppercase tracking-widest">
                The Titan
              </p>

              <h3 className="text-5xl font-black mt-4">
                Custom
              </h3>

              <p className="text-zinc-400 mt-2">
                Full-stack automation.
              </p>

              <ul className="space-y-4 mt-8 text-zinc-300">
                <li>✔ Complete automation</li>
                <li>✔ Team workflows</li>
                <li>✔ AI quoting systems</li>
                <li>✔ Priority support</li>
              </ul>

            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-orange-500/10 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-6 py-28 text-center">

          <p className="text-orange-500 font-bold tracking-widest uppercase">
            READY TO GROW?
          </p>

          <h2 className="text-5xl lg:text-7xl font-black leading-tight mt-6">
            YOUR NEXT JOB
            <br />
            SHOULD NEVER
            <br />
            GO TO VOICEMAIL.
          </h2>

          <p className="text-zinc-300 text-xl mt-8 max-w-3xl mx-auto">
            Start your free 30-day trial today and see how HammerFlow can automate your trade business.
          </p>

          <button className="mt-10 bg-orange-500 hover:bg-orange-400 text-black font-black px-10 py-5 rounded-2xl text-lg transition-all">
            START FREE TRIAL
          </button>

        </div>
      </section>
{/* STICKY TRADE TICKER */}
<div className="fixed bottom-0 left-0 right-0 z-50 border-t border-orange-500/20 bg-black/90 backdrop-blur-xl overflow-hidden">
 <div className="whitespace-nowrap animate-[scroll_30s_linear_infinite] py-3 text-sm font-bold tracking-widest text-orange-500">
    PLUMBERS • ELECTRICIANS • HEATING ENGINEERS • ROOFERS • BUILDERS • LOCKSMITHS • HVAC • RENEWABLES • CARPENTERS • LANDSCAPERS • PLASTERERS • PAINTERS • GAS ENGINEERS • DRAINAGE • CLEANING COMPANIES •
    PLUMBERS • ELECTRICIANS • HEATING ENGINEERS • ROOFERS • BUILDERS • LOCKSMITHS • HVAC • RENEWABLES • CARPENTERS • LANDSCAPERS • PLASTERERS • PAINTERS • GAS ENGINEERS • DRAINAGE • CLEANING COMPANIES •
  </div>

  <style>{`
    @keyframes scroll {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-50%);
      }
    }
  `}</style>
</div>
    </main>
  );
}
