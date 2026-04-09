import { useState, useEffect } from 'react';
import { Search, MapPin, Home, IndianRupee } from 'lucide-react';
import { motion } from 'framer-motion';

const PropertySearch = () => {
    const [activeTab, setActiveTab] = useState<'buy' | 'rent'>('buy');
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const heroHeight = document.getElementById('hero')?.offsetHeight || 500;
            setIsSticky(window.scrollY > heroHeight - 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className={`transition-all duration-300 relative z-40 ${isSticky ? 'hidden md:block fixed top-[70px] left-0 right-0 py-2 bg-brand-bg/95 backdrop-blur-xl shadow-lg border-b border-gray-200' : '-mt-16 sm:-mt-20 px-4'}`}>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className={`glass rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] bg-white ${isSticky ? 'p-2' : 'p-6 sm:p-8'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    {/* Tabs */}
                    {!isSticky && (
                        <div className="flex pb-4 sm:pb-6 border-b border-gray-100 mb-4 sm:mb-6">
                            <button
                                onClick={() => setActiveTab('buy')}
                                className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeTab === 'buy' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                            >
                                Buy
                            </button>
                            <button
                                onClick={() => setActiveTab('rent')}
                                className={`px-6 py-2 rounded-full font-semibold transition-colors ${activeTab === 'rent' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                            >
                                Rent
                            </button>
                        </div>
                    )}

                    {/* Search Fields */}
                    <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${isSticky ? 'items-center' : 'items-end'}`}>
                        <div className="relative">
                            <label className={`block text-brand-navy font-medium mb-1 ${isSticky ? 'hidden' : ''}`}>Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold" size={20} />
                                <select className="w-full pl-10 pr-4 py-3 sm:py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none appearance-none font-medium text-gray-700">
                                    <option value="">Ahmedabad Areas</option>
                                    <option value="sg-highway">SG Highway</option>
                                    <option value="prahlad-nagar">Prahlad Nagar</option>
                                    <option value="bopal">Bopal</option>
                                    <option value="satellite">Satellite</option>
                                    <option value="gota">Gota</option>
                                </select>
                            </div>
                        </div>

                        <div className="relative">
                            <label className={`block text-brand-navy font-medium mb-1 ${isSticky ? 'hidden' : ''}`}>Property Type</label>
                            <div className="relative">
                                <Home className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold" size={20} />
                                <select className="w-full pl-10 pr-4 py-3 sm:py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none appearance-none font-medium text-gray-700">
                                    <option value="">All Types</option>
                                    <option value="flat">Flat / Apartment</option>
                                    <option value="villa">Villa / Bungalow</option>
                                    <option value="commercial">Commercial Office</option>
                                    <option value="plot">Plot</option>
                                </select>
                            </div>
                        </div>

                        <div className="relative">
                            <label className={`block text-brand-navy font-medium mb-1 ${isSticky ? 'hidden' : ''}`}>Budget</label>
                            <div className="relative">
                                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold" size={20} />
                                <select className="w-full pl-10 pr-4 py-3 sm:py-3.5 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none appearance-none font-medium text-gray-700">
                                    <option value="">Any Budget</option>
                                    <option value="10-50">₹10L - ₹50L</option>
                                    <option value="50-100">₹50L - ₹1Cr</option>
                                    <option value="100-300">₹1Cr - ₹3Cr</option>
                                    <option value="300+">₹3Cr+</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <button className="w-full bg-brand-gold text-brand-navy py-3 sm:py-3.5 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-[#b08d41] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200">
                                <Search size={20} />
                                Search
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PropertySearch;
