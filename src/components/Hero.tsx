import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowRight, ShieldCheck, Home as HomeIcon, Award } from 'lucide-react';

// Use a dynamically obtained hero image name from the generated ones. We will map all images in App.tsx or use import.
const Hero = () => {
    return (
        <section id="hero" className="relative min-h-[90vh] flex items-center pt-20">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/hero_bg_ahmedabad_1775737284270.png"
                    alt="Luxury Real Estate Ahmedabad"
                    className="w-full h-full object-cover"
                />
                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-bg"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-gold font-medium mb-6 backdrop-blur-sm">
                            Ahmedabad's Premium Property Consultants
                        </span>
                    </motion.div>

                    <motion.h1
                        className="text-4xl sm:text-5xl lg:text-7xl font-heading font-bold text-white leading-tight mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                    >
                        Find Your Dream Property in <span className="text-brand-gold">Ahmedabad</span>
                    </motion.h1>

                    <motion.p
                        className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl font-light leading-relaxed"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Buy, Sell & Invest in Premium Properties with Trusted Local Experts. Find every happiness & comfort in your new address.
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-5"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <Link
                            to="properties"
                            smooth={true}
                            duration={800}
                            offset={-50}
                            className="cursor-pointer bg-gradient-to-r from-brand-gold to-[#e3bc58] text-brand-navy px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 hover:from-white hover:to-white transition-all duration-300 shadow-[0_8px_30px_rgba(212,175,55,0.3)] transform hover:-translate-y-1"
                        >
                            Browse Properties <ArrowRight size={22} strokeWidth={2.5} />
                        </Link>

                        <Link
                            to="contact"
                            smooth={true}
                            duration={800}
                            offset={-50}
                            className="cursor-pointer glass-dark border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/10 hover:border-white/40 transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Get Free Consultation
                        </Link>
                    </motion.div>
                </div>

                {/* Trust Badges */}
                <motion.div
                    className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <div className="glass-dark rounded-2xl p-4 flex items-center gap-4">
                        <div className="bg-brand-gold/20 p-3 rounded-full text-brand-gold">
                            <HomeIcon size={24} />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">500+</p>
                            <p className="text-gray-300 text-sm">Properties Sold</p>
                        </div>
                    </div>

                    <div className="glass-dark rounded-2xl p-4 flex items-center gap-4">
                        <div className="bg-brand-gold/20 p-3 rounded-full text-brand-gold">
                            <Award size={24} />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">10+ Years</p>
                            <p className="text-gray-300 text-sm">Experience</p>
                        </div>
                    </div>

                    <div className="glass-dark rounded-2xl p-4 flex items-center gap-4">
                        <div className="bg-brand-gold/20 p-3 rounded-full text-brand-gold">
                            <ShieldCheck size={24} />
                        </div>
                        <div>
                            <p className="text-white font-bold text-xl">100%</p>
                            <p className="text-gray-300 text-sm">Verified Listings</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
