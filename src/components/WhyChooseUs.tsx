import { motion } from 'framer-motion';
import { ShieldCheck, IndianRupee, MapPin, Handshake, FileText, Building } from 'lucide-react';

const WhyChooseUs = () => {
    const features = [
        {
            icon: <ShieldCheck size={32} className="text-brand-gold" />,
            title: 'Verified Listings Only',
            desc: 'Every property goes through a rigorous 50-point legal and physical check before listing.'
        },
        {
            icon: <IndianRupee size={32} className="text-brand-gold" />,
            title: 'Best Price Guarantee',
            desc: 'Transparent pricing with no hidden charges. We negotiate the best possible deals.'
        },
        {
            icon: <MapPin size={32} className="text-brand-gold" />,
            title: 'Deep Market Knowledge',
            desc: '10+ years of hyper-local expertise in SG Highway, Bopal, and expanding Ahmedabad areas.'
        },
        {
            icon: <Handshake size={32} className="text-brand-gold" />,
            title: 'End-to-End Support',
            desc: 'From property discovery to possession, we stand by you at every step of the journey.'
        },
        {
            icon: <FileText size={32} className="text-brand-gold" />,
            title: 'Legal Documentation',
            desc: 'Hassle-free registry, title clearing, and name transfer processes handled by experts.'
        },
        {
            icon: <Building size={32} className="text-brand-gold" />,
            title: 'Home Loan Assistance',
            desc: 'Quick approvals with top banking partners at the lowest interest rates available.'
        }
    ];

    return (
        <section id="why-us" className="py-20 bg-white relative overflow-hidden">
            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full blur-3xl -z-0"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl -z-0"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-brand-gold font-bold tracking-wider uppercase mb-2">Why Khushi Real Estate</p>
                        <h2 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy leading-tight mb-6">
                            Your Trusted Real Estate Partner in <span className="text-brand-gold">Ahmedabad</span>
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            We don't just sell properties; we build lifelong relationships. With an extensive portfolio of premium flats, luxury villas, and prime commercial plots, Khushi Real Estate is the preferred choice for hundreds of families and investors across Gujarat.
                        </p>

                        <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 w-full mb-8 lg:mb-0">
                            <img
                                src="/assets/team_meeting_1775737413411.png"
                                alt="Khushi Real Estate Consultation"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent flex items-end p-6">
                                <p className="text-white font-medium text-lg italic">
                                    "Our priority is your peace of mind." <br />— Dipesh Shah, Founder
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {features.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className="bg-brand-bg rounded-2xl p-6 border border-gray-100 hover:border-brand-gold/30 hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className="bg-white w-14 h-14 rounded-xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="text-xl font-bold text-brand-navy mb-2">{item.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
