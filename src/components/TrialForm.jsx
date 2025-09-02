import React, { useState } from 'react';

function TrialForm({ onClose }) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        class: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log(form);
        setSubmitted(true);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-8 max-w-md w-full">
                {submitted ? (
                    <div className="grid place-items-center py-10 text-center">
                        <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <p className="text-sm font-semibold text-slate-800">Thanks! We'll reach out shortly.</p>
                        <button onClick={onClose} className="mt-4 text-sm font-semibold bg-violet-600 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-violet-700 transition ease-in-out duration-300">Close</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="grid gap-4">
                        <h2 className="text-2xl font-bold mb-4">Start Free Trial</h2>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your full name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                autoFocus
                                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none ring-sky-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring"
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="you@example.com"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none ring-sky-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring"
                            />
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <input
                                type="tel"
                                name="phone"
                                placeholder="+91 98765 43210"
                                value={form.phone}
                                onChange={handleChange}
                                required
                                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none ring-sky-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring"
                            />
                            <select
                                name="class"
                                value={form.class}
                                onChange={handleChange}
                                required
                                className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none ring-sky-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring"
                            >
                                <option value="" disabled>Select class</option>
                                {["KG", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"].map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                        <textarea
                            name="message"
                            rows={4}
                            placeholder="Tell us a bit about your child or goals..."
                            value={form.message}
                            onChange={handleChange}
                            className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none ring-sky-200 placeholder:text-slate-400 focus:border-sky-400 focus:ring"
                        />
                        <button type="submit" className="mt-2 text-sm font-semibold bg-violet-600 text-white rounded-xl px-3 py-2 cursor-pointer hover:bg-violet-700 transition ease-in-out duration-300">Submit</button>
                        <p className="text-xs text-slate-500">By continuing, you agree to our terms and privacy policy.</p>
                        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default TrialForm;