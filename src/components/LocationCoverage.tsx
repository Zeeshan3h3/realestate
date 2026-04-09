import { motion } from 'framer-motion';
import { Map } from 'lucide-react';

const locations = [
    { name: 'SG Highway', count: '120+ Properties', desc: 'Premium luxury segment' },
    { name: 'Prahlad Nagar', count: '85+ Properties', desc: 'Commercial & High-end Residential' },
    { name: 'Bopal / South Bopal', count: '150+ Properties', desc: 'Villas & Family Apartments' },
    { name: 'Satellite', count: '60+ Properties', desc: 'Established Premium Area' },
    { name: 'Gota', count: '95+ Properties', desc: 'Fast-growing Mid-Premium' },
    { name: 'Chandkheda', count: '45+ Properties', desc: 'High ROI Investment' }
];

const LocationCoverage = () => {
    return (
        <section className="py-20 bg-brand-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-4"
                    >
                        Major Areas We Cover
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 text-lg max-w-2xl mx-auto"
                    >
                        We have exhaustive inventory and deep hyper-local expertise across Ahmedabad's most sought-after prime locations.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {locations.map((loc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:border-brand-gold/50 hover:shadow-lg transition-all duration-300 flex items-start gap-4 group cursor-pointer"
                        >
                            <div className="bg-brand-bg p-3 rounded-full text-brand-navy group-hover:bg-brand-navy group-hover:text-white transition-colors duration-300">
                                <Map size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-brand-navy mb-1 group-hover:text-brand-gold transition-colors">{loc.name}</h3>
                                <p className="text-brand-gold text-sm font-medium mb-1">{loc.count}</p>
                                <p className="text-gray-500 text-sm">{loc.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LocationCoverage;
