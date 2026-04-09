import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative">
                            <img
                                src="/assets/krs2.webp"
                                alt="Khushi Real Estate Branding"
                                className="w-full rounded-3xl shadow-2xl z-10 relative"
                            />
                            <div className="absolute -bottom-6 -right-6 w-full h-full bg-brand-gold/20 rounded-3xl -z-0"></div>
                            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-navy/10 rounded-full blur-2xl -z-0"></div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="w-full lg:w-1/2"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <p className="text-brand-gold font-bold tracking-wider uppercase mb-2">Our Story</p>
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-6">
                            Building Trust, One Home at a Time
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Khushi Real Estate is a premier Ahmedabad-based property consultancy dedicated to helping families and investors find the right property at the best price. Founded by Dipesh Shah, our mission has always been transparency and customer satisfaction.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Whether you are looking for a luxury 3BHK flat on SG Highway, a premium villa in Bopal, or a high-ROI commercial space, our deep local market knowledge ensures you make the right investment.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 sm:gap-6 justify-center lg:justify-start mt-4">
                            <div className="text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-brand-navy">10+</p>
                                <p className="text-gray-500 font-medium text-sm sm:text-base">Years Trust</p>
                            </div>
                            <div className="hidden sm:block w-px h-12 bg-gray-200"></div>
                            <div className="text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-brand-navy">500+</p>
                                <p className="text-gray-500 font-medium text-sm sm:text-base">Happy Families</p>
                            </div>
                            <div className="hidden sm:block w-px h-12 bg-gray-200"></div>
                            <div className="text-center">
                                <p className="text-2xl sm:text-3xl font-bold text-brand-navy">100%</p>
                                <p className="text-gray-500 font-medium text-sm sm:text-base">Transparency</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
