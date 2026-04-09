import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, ShieldCheck } from 'lucide-react';

const LeadCapture = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formState, setFormState] = useState({
        name: '',
        phone: '',
        requirement: ''
    });

    const [txSubmitted, setTxSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setTxSubmitted(true);
            setFormState({ name: '', phone: '', requirement: '' });

            // Reset success message
            setTimeout(() => setTxSubmitted(false), 5000);
        }, 1500);
    };

    return (
        <section className="py-20 relative overflow-hidden bg-brand-navy">
            {/* Dynamic background shapes */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="text-center mb-10">
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
                            Looking for the Best Property Deals in Ahmedabad?
                        </h2>
                        <p className="text-gray-300 text-lg">
                            Drop your details. Our expert will call you back with exclusive offline inventory.
                        </p>
                    </div>

                    {txSubmitted ? (
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-green-500/20 border border-green-500/50 rounded-2xl p-8 text-center"
                        >
                            <CheckCircle2 size={64} className="text-green-400 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
                            <p className="text-green-100">Dipesh Shah or a senior consultant will contact you within 10 minutes.</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
                            <div className="flex-1">
                                <input
                                    type="text"
                                    required
                                    placeholder="Your Name"
                                    value={formState.name}
                                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                    className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="flex-1">
                                <input
                                    type="tel"
                                    required
                                    pattern="[0-9]{10}"
                                    placeholder="Phone Number (10 digits)"
                                    value={formState.phone}
                                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                                    className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all"
                                />
                            </div>
                            <div className="flex-1">
                                <select
                                    required
                                    value={formState.requirement}
                                    onChange={(e) => setFormState({ ...formState, requirement: e.target.value })}
                                    className="w-full px-5 py-4 bg-[#143250] border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-brand-gold focus:border-transparent transition-all appearance-none"
                                >
                                    <option value="" disabled>I am looking for...</option>
                                    <option value="buy-flat">Buy Flat/Apartment</option>
                                    <option value="buy-villa">Buy Villa/Bungalow</option>
                                    <option value="commercial">Commercial/Office Space</option>
                                    <option value="rent">Rent a Property</option>
                                    <option value="sell">Sell My Property</option>
                                </select>
                            </div>
                            <div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="h-full w-full md:w-auto px-10 py-4 bg-gradient-to-r from-brand-gold to-[#e3bc58] text-brand-navy rounded-xl font-bold text-lg hover:from-white hover:to-white transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] disabled:opacity-70 animate-pulse-slow"
                                >
                                    {isSubmitting ? 'Sending...' : (
                                        <>Get Callback <Send size={20} /></>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}

                    <div className="text-center mt-6 flex items-center justify-center gap-2 text-sm text-gray-400">
                        <ShieldCheck size={16} className="text-brand-gold" />
                        <span>No spam. 100% genuine assistance & data privacy.</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default LeadCapture;
