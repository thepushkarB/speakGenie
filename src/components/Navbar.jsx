import React from 'react';

function Navbar({ onStartTrial }) {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-white/60">
        {/* container */}
        <div className="flex items-center justify-between py-2 px-36 mx-auto max-w-7xl">

            <div className="flex items-center gap-2">
                {/* logo */}
                <div className="h-9 w-9 grid place-items-center rounded-xl shadow-xl shadow-gray-400/30 "> 🧠 </div>
                {/* company name */}
                <div className="text-lg font-bold tracking-tight">
                    Topmind Care
                </div>

            </div>

            <div className="flex items-center gap-6">
                {/* Nav */}
                <nav className="flex gap-6 text-sm font-bold text-violet-600">
                    <a href="#" className="transition ease-in-out duration-150 hover:text-shadow-md hover:text-shadow-violet-500/30 hover:scale-[1.02]"> Why </a>
                    <a href="#" className="transition ease-in-out duration-150 hover:text-shadow-md hover:text-shadow-violet-500/30 hover:scale-[1.02]"> Programs </a>
                    <a href="#" className="transition ease-in-out duration-150 hover:text-shadow-md hover:text-shadow-violet-500/30 hover:scale-[1.02]"> Features </a>
                    <a href="#" className="transition ease-in-out duration-150 hover:text-shadow-md hover:text-shadow-violet-500/30 hover:scale-[1.02]"> For Parents </a>
                    <a href="#" className="transition ease-in-out duration-150 hover:text-shadow-md hover:text-shadow-violet-500/30 hover:scale-[1.02]"> FAQ </a>
                </nav>

                {/* trial button */}
                <div className="flex items-center gap-3">
                    <button onClick={onStartTrial} className="text-sm font-semibold bg-violet-600 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-violet-700 transition ease-in-out duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-violet-500/50">
                        Start Free
                    </button>
                </div>
            </div>
        </div>
        <div className="h-[2px] w-full bg-gray-200"></div>
    </header>
  )
}

export default Navbar;
