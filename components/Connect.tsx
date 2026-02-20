import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Connect: React.FC = () => {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormState('submitting');

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            // Using your Formspree ID: mwvnnykq
            const response = await fetch('https://formspree.io/f/mwvnnykq', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setFormState('success');
                form.reset();
            } else {
                setFormState('error');
            }
        } catch (error) {
            setFormState('error');
        }
    };

    return (
        <div className="min-h-screen bg-[#0B0B0B] text-white pt-32 pb-20 px-6 selection:bg-[#FF5A00] selection:text-black">
            {/* Background Decorative Elements */}
            {/* ... */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[20%] right-[10%] w-[30vw] h-[30vw] bg-[#FF5A00]/5 blur-[120px] rounded-full" />
                <div className="absolute bottom-[10%] left-[5%] w-[25vw] h-[25vw] bg-white/[0.02] blur-[100px] rounded-full" />
            </div>

            <div className="container mx-auto max-w-7xl relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                    {/* Left Column: Branding and Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                    >
                        <span className="text-[#FF5A00] font-bold uppercase text-[11px] tracking-[0.5em] mb-8 block">
                            Contact / Inquiries
                        </span>
                        <h1 className="text-7xl md:text-[10vw] font-anton leading-none uppercase tracking-tighter mb-12">
                            Let's build <br /> your <span className="text-[#FF5A00]">software.</span>
                        </h1>

                        <div className="space-y-16">
                            <div className="group cursor-pointer">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4 transition-colors group-hover:text-[#FF5A00]">Direct Email</p>
                                <a
                                    href="mailto:ryucentech@gmail.com"
                                    className="text-2xl md:text-5xl font-light text-white hover:text-[#FF5A00] transition-all border-b border-white/5 pb-4 md:pb-8 inline-block"
                                >
                                    ryucentech@gmail.com
                                </a>
                            </div>

                            <div className="flex flex-col space-y-4">
                                <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest leading-loose">
                                    Based in Industrial Hubs <br />
                                    Operating Globally <br />
                                    2026 Strategy
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Glassmorphic Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
                        className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            {formState === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs font-mono uppercase tracking-widest text-center"
                                >
                                    Transmission Interrupted. Please check your connection or try again.
                                    <button onClick={() => setFormState('idle')} className="block mx-auto mt-2 underline">Retry</button>
                                </motion.div>
                            )}

                            {formState !== 'success' ? (
                                <motion.form
                                    key="form"
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-10"
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="space-y-3 group">
                                            <p className="text-gray-500 uppercase text-[9px] font-bold tracking-widest transition-colors group-focus-within:text-[#FF5A00]">Your Identity</p>
                                            <input
                                                required
                                                name="name"
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#FF5A00] transition-colors text-lg font-light text-white placeholder:text-white/10"
                                            />
                                        </div>
                                        <div className="space-y-3 group">
                                            <p className="text-gray-500 uppercase text-[9px] font-bold tracking-widest transition-colors group-focus-within:text-[#FF5A00]">Email Address</p>
                                            <input
                                                required
                                                name="email"
                                                type="email"
                                                placeholder="john@example.com"
                                                className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#FF5A00] transition-colors text-lg font-light text-white placeholder:text-white/10"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3 group">
                                        <p className="text-gray-500 uppercase text-[9px] font-bold tracking-widest transition-colors group-focus-within:text-[#FF5A00]">Project Intent</p>
                                        <textarea
                                            required
                                            name="message"
                                            placeholder="Tell us about the challenge..."
                                            rows={5}
                                            className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#FF5A00] transition-colors resize-none text-lg font-light text-white placeholder:text-white/10"
                                        />
                                    </div>

                                    <motion.button
                                        disabled={formState === 'submitting'}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full bg-[#FF5A00] text-white py-6 font-anton text-2xl md:text-3xl tracking-widest uppercase rounded-2xl hover:bg-white hover:text-black transition-all shadow-xl shadow-[#FF5A00]/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {formState === 'submitting' ? 'Transmitting...' : 'Send Message'}
                                    </motion.button>

                                    <p className="text-center font-mono text-[9px] text-gray-600 uppercase tracking-widest">
                                        Encrypted Pipeline / Secured Communication
                                    </p>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="py-20 flex flex-col items-center text-center space-y-8"
                                >
                                    <div className="w-24 h-24 bg-[#FF5A00]/10 rounded-full flex items-center justify-center border border-[#FF5A00]/20">
                                        <motion.div
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            className="text-4xl text-[#FF5A00] font-anton"
                                        >
                                            ✓
                                        </motion.div>
                                    </div>
                                    <div>
                                        <h3 className="font-anton text-4xl uppercase mb-4">Transmission Successful</h3>
                                        <p className="text-gray-400 font-light text-lg">
                                            Your inquiry has been logged. <br /> Our engineers will review and respond shortly.
                                        </p>
                                    </div>
                                    <button
                                        onClick={() => setFormState('idle')}
                                        className="font-mono text-[10px] text-[#FF5A00] uppercase tracking-widest hover:text-white transition-colors"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Connect;
