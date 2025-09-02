import React from "react";

const programs = [
  {
    title: "Little Explorers (4–6)",
    desc: "Three to five-minute stories with animal friends that teach belly-breathing, noticing sounds, and gentle stretching.",
    image:
      "https://images.squarespace-cdn.com/content/v1/5ad4c28ef2e6b1077d7eed5f/1598029839519-PYDVGO5U4FCGUJBB3TC5/jeffery-erhunse-BQMZ5ligqps-unsplash.jpg?format=2500w",
    tags: ["🐻 Cosy Corner", "🎵 Calm Music", "🏅 Sticker Badges"],
  },
  {
    title: "Brave Thinkers (7–10)",
    desc: "Mindset stories, focus timers, and kindness practices that build confidence and classroom readiness.",
    image:
      "https://miro.medium.com/v2/resize:fit:1400/format:webp/1*I0TxyJl63mfJ6-PKWEuBew.jpeg",
    tags: ["⏱️ Focus Timer", "📝 Gratitude Notes", "🌟 Streak Rewards"],
  },
  {
    title: "Calm & Curious (11–14)",
    desc: "Longer meditations, reframing thoughts, and sleep stories for deeper rest and emotional balance.",
    image:
      "https://azimpremjiuniversity.edu.in/imager/photos/pages/temp_aasdfadyxsxyjbcskieytijlbbamerddfpbm/1180327/LBP_4b32b63c5c28c858e051e9d1a2a717a1.jpg",
    tags: ["⏱️ Mindset Minis", "🌙 Sleep Stories", "🎯 Goal Cards"],
  },
];

const cardsText = [
    {bText: "Ad-Free & Safe", sText:"Child-first design with privacy controls and no extrernal ads."},
    {bText: "Rewards that Motivates", sText:"Stars, badges and gentle steraks enourage healty habits - no pressure."},
    {bText: "Offline Access", sText:"Download favourite sessions for calm on the go."},
    {bText: "Sleep Mode", sText:"Fade-out music and dim visuals help kids drift off peacefully."},
    {bText: "Classroom Friendly", sText:"Teacher oacks with 5-minute start-pf-class resets and poster."},
    {bText: "Multi-Child Profiles", sText:"Personalised tracks for each child in family."}
];

function Programs() {
  return (
    <section id="programs" className="bg-slate-50 py-14">
      <div className="mx-auto max-w-7xl px-36">
        <h1 className="text-2xl font-bold tracking-tight">
          Programs for Every Age
        </h1>
        <p className="mt-2 text-sm max-w-xl text-slate-700">
          Pick a track or mix and match. Each program grows with your child.
        </p>

        <div className="mt-12 space-y-16">
          {programs.map((p, idx) => (
            <div
              key={p.title}
              className={`flex flex-col md:flex-row ${
                idx % 2 === 1 ? "md:flex-row-reverse" : ""
              } items-center gap-8`}
            >
              {/* Image */}
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="h-full w-full md:w-1/2 rounded-2xl object-cover"
              />

              {/* Text Content */}
              <div className="md:w-1/2 space-y-4">
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="text-sm text-slate-600">{p.desc}</p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 ring-1 ring-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


        {/* Built for Kids */}
        {/* container */}
        <div className="mx-auto max-w-7xl px-36 py-14">
            {/* section title */}
            <h1 className="text-2xl font-bold tracking-tight">
                Built for Kids, Loved by Parents
            </h1>

            {/* cards */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">
                {cardsText.map((item) => (
                    <div className="flex felx-col items-center justify-center gap-6" key={item.bText}>
                        <div className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                            <div>
                                <h4 className="text-base font-semibold text-slate-900">{item.bText}</h4>
                                <p className="mt-1 text-sm text-slate-600">{item.sText}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}

export default Programs;