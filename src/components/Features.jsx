import React from 'react';

function Features() {

    const features = [
        { badgeText:"Story Meditations", bText:"Guided Adventures", sText:"Short, age-wise journeys that help kids calm their bodies and name their feelings."},
        { badgeText:"Anytime Calm", bText:"Tools for Big Feelings", sText:"Quick 'reset' audios for anger, worry, pre-exam jitters, and bedtime battles."},
        { badgeText:"Parent Hub", bText:"Guides & Routines", sText:"Weeky tips, printable charts, and simple routines you can use at home or school."}
    ]

  return (
    <section id="why" className="">
        {/* container */}
        <div className="flex items-center justify-between py-20 px-36 mx-auto max-w-7xl">
            <div className="flex flex-col text-left gap-6">
                <h1 className="text-2xl font-bold tracking-tight">
                    Why Mindery Kids ?
                </h1>

                <p className="text-sm max-w-xl text-slate-700">
                    Children learn best through play and stories. Our sessions blend gentle breathing, guided imagery, and music to make mindfulness enjoyable and effective.
                </p>

                {/* cards */}
                <div className="flex felx-col items-center justify-center gap-6">
                    {features.map((item) => (
                        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                            {/* badge */}
                            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 ring-1 ring-inset ring-green-200 mb-1">
                                {item.badgeText}
                            </span>
                            {/* big text */}
                            <h1 className="text-2xl font-bold mb-3">{item.bText}</h1>
                            {/* small text */}
                            <p className="text-sm max-w-xl text-slate-700">
                                {item.sText}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    </section>

  );
}

export default Features;
