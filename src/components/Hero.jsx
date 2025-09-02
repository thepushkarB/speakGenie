import React from "react";
import { motion } from "framer-motion";

function Hero({ onStartTrial })  {

    return (
        <section className="realitive overflow-hidden"> 
            {/* container */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="relative items-center justify-between px-36 mx-auto max-w-7xl grid grid-cols-2 gap-10 py-12"
            >
                {/* left col */}
                <div className="flex flex-col gap-4 w-96">
                    {/* badge */}
                    <span className="w-52 inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-inset ring-violet-200">
                        {/* <Sparkles className="h-3 w-3" /> {children} */}
                        🌈 Calm Minds, Happy Hearts
                    </span>

                    {/* big text */}
                    <h1 className="text-4xl font-bold">Mindfulness & Meditation for Kids (4-14)</h1>

                    {/* small text */}
                     <p className="text-sm max-w-xl text-slate-700">
                        Fun, story-based meditations that build focus, kindness, and confidence. 
                        <br />
                        Safe, ad-free, and crafted with child-development experts.
                     </p>

                    {/* buttons */}
                    <div className="flex gap-3">
                        <button 
                            onClick={onStartTrial}
                            className="text-sm font-semibold bg-violet-600 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-violet-700 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/50"
                        >
                            Start Free Trial
                        </button>
                        <button className="text-sm font-semibold bg-green-500 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-green-600 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-green-400/50">
                            Explore Programs
                        </button>
                    </div>

                    {/* mini cards */}
                    <div className="flex gap-3 items-center text-slate-700"> 
                        {[
                            {emoji: "🧠", sText: "Improves", bText: "Focus"},
                            {emoji: "😌", sText: "Reduces", bText: "Stress"},
                            {emoji: "💤", sText: "Better", bText: "Sleep"},
                            {emoji: "❤️", sText: "Builts", bText: "Empathy"}
                        ].map((item) => (
                            <span className="flex items-center gap-[9px] bg-white rounded-xl px-2 py-3 shadow-lg shadow-gray-300 cursor-pointer hover:bg-gray-100 transition ease-in-out duration-200 hover:scale-[1.02]">{item.emoji} 
                                <span className="text-[10px] flex flex-col font-semibold">
                                    {item.sText} 
                                    <span className="text-[18px] font-bold">
                                        {item.bText}
                                    </span>
                                </span>
                            </span>
                        ))}
                    </div>
                </div>
                

                {/* rigth col */}
                <div className=" w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
                    {/* Placeholder visual */}
                    <img
                        src="https://images.stockcake.com/public/7/e/a/7eacd6a5-64c7-4e01-a2b2-d44794810669_large/kids-practicing-mindfulness-stockcake.jpg"
                        alt="Kids practicing mindfulness"
                        className="h-full w-full object-cover"
                    />
                </div>
            </motion.div>
        </section>
    );
}

export default Hero;