import React from 'react';

function Footer() {
    return (
        <footer className="border-t border-slate-200 text-sm text-slate-800">
            <div className="mx-auto max-w-7xl px-36 py-14 flex flex-col items-center justify-between gap-4 md:flex-row">
                {/* col 1*/}
                <div className="flex flex-col items-right gap-2">
                    <div className="flex items-center gap-2">
                        {/* logo */}
                        <div className="h-9 w-9 grid place-items-center rounded-xl shadow-xl shadow-gray-400/30 "> 🧠 </div>
                        {/* company name */}
                        <div className="text-lg font-bold tracking-tight">
                            Topmind Care
                        </div>
                    </div>
                    <p>
                        Mindfullness for growing minds. © {new Date().getFullYear()} Mindery Kids.
                    </p>
                </div>

                {/* col 2 */}
                <div>
                    <p className="text-slate-600">Contact</p>
                    <div className="flex items-center gap-3 text-violet-600">
                        <a href="#" className="hover:text-violet-900">Instagram</a>
                        <a href="#" className="hover:text-violet-900">YouTube</a>
                        <a href="#" className="hover:text-violet-900">Twitter/X</a>
                    </div>

                </div>

                {/* col 3 */}
                <div>
                    <p className="text-slate-600">Legal</p>
                    <div className="flex items-center gap-1 text-violet-600">
                        <a href="#" className="hover:text-violet-900">Privacy</a>
                        <a href="#" className="hover:text-violet-900">.</a>
                        <a href="#" className="hover:text-violet-900">Terms/X</a>
                    </div>

                </div>
            </div>
        </footer>
    )
}

export default Footer;
