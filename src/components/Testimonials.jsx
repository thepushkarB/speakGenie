import React from "react";

function Testimonials() {

    const testimonials = [
        { review: "Bedtime is finally peaceful. My 6-year-old asks for the Story Boat every night.", reviewer: "Priya, parent of 6-year-old" },
        { review: "The 5-minute 'reset' before homework has been a game changer focus.", reviewer: "Ravi, Dad of 10-year-old" },
        { review: "Our class uses breathing games after lunch, Kids come back calm and ready.", reviewer: "Anika, Grade 4 Teacher" },
    ]

    return(
        <section className="pt-14 md:pt-20">
            {/* container */}
            <div className="mx-auto max-w-7xl px-36 py-14">
                {/* section title */}
                <h1 className="text-2xl font-bold tracking-tight">
                    What Families Say
                </h1>

                {/* cards */}
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {testimonials.map((item, idx) => (
                        <div key={idx} className="flex flex-col gap-4 bg-white p-3 shadow-sm border border-slate-200 rounded-xl cursor-pointer hover:shadow-lg transitions ease-in-out duration-200">
                            <div className="flex items-center gap-1 text-slate-700">
                                <p className="h-4 w-4 fill-current">★★★★★</p>
                            </div>
                            <p className="text-sm text-slate-700">
                                {`"${item.review}"`}
                            </p>
                            <p className="text-xs text-slate-700">— {item.reviewer}</p>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}

export default Testimonials;