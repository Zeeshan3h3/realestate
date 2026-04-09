import { motion } from 'framer-motion';
import { MapPin, Maximize, BedDouble, Phone } from 'lucide-react';

const properties = [
    {
        id: 1,
        title: '3BHK Luxury Flat',
        price: '₹ 85 Lakhs',
        location: 'SG Highway, Ahmedabad',
        specs: { beds: 3, sqft: '1450 sq ft' },
        image: '/assets/prop_3bhk_interior_1775737302615.png',
        hotDeal: true,
        type: 'Sale'
    },
    {
        id: 2,
        title: 'Premium Independent Villa',
        price: '₹ 3.5 Cr',
        location: 'Bopal, Ahmedabad',
        specs: { beds: 4, sqft: '3200 sq ft' },
        image: '/assets/prop_villa_bopal_1775737322169.png',
        hotDeal: false,
        type: 'Sale'
    },
    {
        id: 3,
        title: 'Modern Commercial Space',
        price: '₹ 1.2 Cr',
        location: 'Prahlad Nagar, Ahmedabad',
        specs: { beds: 0, sqft: '800 sq ft' },
        image: '/assets/prop_office_1775737340805.png',
        hotDeal: true,
        type: 'Sale / Rent'
    },
    {
        id: 4,
        title: 'Luxury Penthouse',
        price: '₹ 4.2 Cr',
        location: 'Satellite, Ahmedabad',
        specs: { beds: 5, sqft: '4500 sq ft' },
        image: '/assets/prop_penthouse_1775737374231.png',
        hotDeal: false,
        type: 'Sale'
    },
    {
        id: 5,
        title: '2BHK Premium Apartment',
        price: '₹ 65 Lakhs',
        location: 'Gota, Ahmedabad',
        specs: { beds: 2, sqft: '1150 sq ft' },
        image: '/assets/blog_skyline_1775737391906.png', // Fallback to skyline for now
        hotDeal: false,
        type: 'Sale'
    },
    {
        id: 6,
        title: 'Ready Office Outlet',
        price: '₹ 45 Lakhs',
        location: 'Chandkheda, Ahmedabad',
        specs: { beds: 0, sqft: '400 sq ft' },
        image: '/assets/krs5.webp', // Real image from business
        hotDeal: false,
        type: 'Sale'
    }
];

const FeaturedProperties = () => {
    return (
        <section id="properties" className="py-20 bg-brand-bg relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-brand-gold font-bold tracking-wider uppercase mb-2"
                    >
                        Exclusive Listings
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-heading font-bold text-brand-navy"
                    >
                        Featured Properties
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((prop, index) => (
                        <motion.div
                            key={prop.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgb(0,0,0,0.05)] hover:shadow-[0_10px_40px_rgb(0,0,0,0.1)] transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={prop.image}
                                    alt={prop.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
                                />
                                <div className="absolute top-4 left-4 flex gap-2">
                                    <span className="bg-brand-navy/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                        {prop.type}
                                    </span>
                                    {prop.hotDeal && (
                                        <span className="bg-red-500/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                                            🔥 Hot Deal
                                        </span>
                                    )}
                                </div>
                                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl">
                                    <span className="text-brand-navy font-bold text-xl">{prop.price}</span>
                                </div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-brand-navy mb-2 line-clamp-1">{prop.title}</h3>
                                <p className="text-gray-500 flex items-center gap-1 mb-4 text-sm">
                                    <MapPin size={16} className="text-brand-gold" /> {prop.location}
                                </p>

                                <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-100 mt-auto">
                                    {prop.specs.beds > 0 && (
                                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                                            <BedDouble size={18} className="text-brand-gold" /> {prop.specs.beds} BHK
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2 text-gray-700 font-medium">
                                        <Maximize size={18} className="text-brand-gold" /> {prop.specs.sqft}
                                    </div>
                                </div>

                                <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
                                    <button className="w-full sm:flex-1 border border-brand-navy text-brand-navy py-2.5 rounded-xl font-semibold hover:bg-brand-navy hover:text-white transition-colors">
                                        View Details
                                    </button>
                                    <a href="tel:9824040239" className="w-full sm:flex-1 bg-brand-gold text-brand-navy py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#b08d41] transition-colors">
                                        <Phone size={18} /> Call Now
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button className="bg-brand-navy text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-brand-gold hover:text-brand-navy transition-colors duration-300 shadow-xl">
                        View All Properties in Ahmedabad
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProperties;
