import React from "react";

function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      desc: "Perfect for new explorers",
      features: [
        "5 guided meditations",
        "2 sleep stories",
        "Parent starter kit",
      ],
      cta: "Get Started",
    },
    {
      name: "Premium",
      price: "₹299/mo",
      desc: "Unlock full potential",
      features: [
        "Unlimited meditations",
        "Sleep stories & calming music",
        "Printable guides for parents",
      ],
      cta: "Upgrade Now",
    },
    {
      name: "Family",
      price: "₹499/mo",
      desc: "For multiple kids",
      features: [
        "4 child profiles",
        "Rewards & streaks",
        "Classroom meditation pack",
      ],
      cta: "Get Family Plan",
    },
  ];

  const comparisonData = [
    {
      feature: "Child-Friendly Guided Meditations",
      mindery: "Story-based, fun & short",
      others: "Generic adult content"
    },
    {
      feature: "Safe & Ad-Free Environment", 
      mindery: "100% secure for kids",
      others: "Ads & distractions"
    },
    {
      feature: "Age-Specific Programs",
      mindery: "Tailored for 4–14", 
      others: "One-size-fits-all"
    },
    {
      feature: "Parent & Teacher Support",
      mindery: "Guides, printables, progress insights",
      others: "Limited or none"
    }
  ];

  return (
    <section id="pricing" className="bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-36">
        {/* Comparison Table */}
        <div className="text-center mb-12">
          <h2 className="text-left text-3xl font-bold tracking-tight text-slate-900 mb-8">
            Why Choose Mindery Kids Over Others?
          </h2>
          
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left py-4 px-6 font-semibold text-slate-900 text-sm">Feature</th>
                    <th className="text-center py-4 px-6 font-semibold text-violet-600 text-sm">Mindery Kids</th>
                    <th className="text-center py-4 px-6 font-semibold text-slate-500 text-sm">Other Apps</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="border-b border-slate-100 last:border-b-0">
                      <td className="py-4 px-6 font-medium text-slate-700 text-sm">
                        {row.feature}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-emerald-500 text-lg">✅</span>
                          <span className="text-sm text-slate-700">{row.mindery}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="text-red-500 text-lg">❌</span>
                          <span className="text-sm text-slate-500">{row.others}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="bg-violet-100/50 px-3 py-14 rounded-xl">
            <div className="text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
                Choose Your Plan
            </h2>
            <p className="text-slate-600">
                Start free, cancel anytime. No hidden charges.
            </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {plans.map((p) => (
                <div
                key={p.name}
                className={`relative rounded-2xl bg-white p-6 shadow-sm border transition-all duration-200 hover:shadow-md border-slate-200`}
                >
                
                <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">{p.name}</h3>
                    <p className="text-sm text-slate-500 mb-3">{p.desc}</p>
                    <div className="mb-4">
                    <span className="text-4xl font-black text-violet-600">{p.price}</span>
                    {p.price !== "Free" && <span className="text-slate-500 text-sm ml-1"></span>}
                    </div>
                </div>

                <ul className="space-y-3 mb-8">
                    {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                        <span className="text-emerald-500 text-sm mt-0.5 flex-shrink-0">✅</span>
                        <span className="text-sm text-slate-600 leading-relaxed">{f}</span>
                    </li>
                    ))}
                </ul>

                <button
                    onClick={() => console.log(`${p.cta} clicked for ${p.name}`)}
                    className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition ease-in-out duration-300 hover:bg-violet-600 hover:text-white text-slate-800 shadow-sm bg-slate-100 cursor-pointer hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/50`}
                >
                    {p.cta}
                </button>
                </div>
            ))}
            </div>
        </div>

        {/* Parent-Teacher Hub card */}
        <div className="mt-16 text-left pl-10 bg-violet-100/50 py-6 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
                Parent & Teacher Hub
            </h2>
            <p className="text-slate-600 max-w-2xl mb-8 text-left">
                Practical guides, printable routines, and progress insights so you can support mindfulness at home and school.
            </p>
        
            <div className="flex flex-wrap justify-left gap-4">
                <button className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-300/50 cursor-pointer">
                    <span className="text-lg">📥</span>
                    <span className="text-violet-600 font-bold">Download Starter Kit (PDF)</span>
                </button>
                
                <button className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-300/50 cursor-pointer">
                    <span className="text-lg">🗓️</span>
                    <span className="text-violet-600 font-bold">7-Day Calm Plan</span>
                </button>
                
                <button className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-300/50 cursor-pointer">
                    <span className="text-lg">🏫</span>
                    <span className="text-violet-600 font-bold">Classroom Pack</span>
                </button>
            </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;