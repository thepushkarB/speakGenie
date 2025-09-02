import React, { useState } from "react";

function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "What ages is this for?",
            answer: "We design tracks for ages 4–14 with age-appropriate timing and themes.",
        },
        {
            question: "How long are the sessions?",
            answer: "Sessions are 5 minutes long, perfect for bedtime or any quiet moment.",
        },
        {
            question: "Is it safe & ad-free?",
            answer: "Yes, it's safe and ad-free. No personal data is collected.",
        },
        {
            question: "Can schools use it?",
            answer: "Yes, sessions are classroom friendly with group tips.",
        },
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="pt-5 md:pt-10">
            {/* container */}
            <div className="mx-auto max-w-7xl px-36 py-14">
                {/* heading */}
                <h1 className="text-2xl font-bold tracking-tight">
                    Frequently Asked Questions
                </h1>

                <div className="mt-8 flex flex-col gap-4 border bg-white border-slate-200/80 p-5 rounded-xl">
                    {faqs.map((faq, index) => (
                        <div key={index} className="p-1 hover:bg-slate-100 rounded-md transition ease-in-out duration-300">
                            <div
                                className="flex flex-col gap-2 cursor-pointer"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span className="text-lg font-semibold">{faq.question}</span>
                                {openIndex === index && (
                                    <p className="text-sm text-slate-600">{faq.answer}</p>
                                )}
                            </div>
                            <span className="h-[1px] w-full bg-slate-200"></span>
                        </div>
                    ))}
                </div>
            </div>

            {/* container */}
            <div className="mx-auto max-w-7xl px-36 mb-16">
                <div className="mt-16 text-left pl-10 bg-violet-100/50 py-6 rounded-xl shadow-lg">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
                        Start Your Child's Mindfulness Journey
                    </h2>
                    <p className="text-slate-600 max-w-2xl mb-8 text-left">
                        Try fit free, Build calm , focus, and kindness- one small pratice a day.
                    </p>

                    {/* buttons */}
                    <div className="flex gap-3">
                        <button
                            className="text-sm font-semibold bg-violet-600 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-violet-700 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/50"
                        >
                            Create Account
                        </button>
                        <button className="text-sm font-semibold bg-green-500 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-green-600 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-400/50">
                            Downlaod App
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FAQ;