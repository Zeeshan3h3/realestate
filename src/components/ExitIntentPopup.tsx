import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { Link } from 'react-scroll';

const ExitIntentPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [hasShown, setHasShown] = useState(false);

    useEffect(() => {
        const handleMouseLeave = (e: MouseEvent) => {
            // Trigger if mouse leaves from the top of the window
            if (e.clientY <= 0 && !hasShown) {
                setIsVisible(true);
                setHasShown(true);
            }
        };

        document.addEventListener('mouseleave', handleMouseLeave);
        return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }, [hasShown]);

    return (
        <AnimatePresence>
            {isVisible && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm"
                        onClick={() => setIsVisible(false)}
                    ></motion.div>

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="bg-white rounded-3xl w-full max-w-2xl relative z-10 overflow-hidden shadow-2xl flex flex-col md:flex-row"
                    >
                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-gray-100 p-2 rounded-full backdrop-blur-md text-gray-500 hover:text-gray-800 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        {/* Image side */}
                        <div className="w-full md:w-5/12 h-48 md:h-auto relative hidden md:block">
                            <img
                                src="/assets/prop_penthouse_1775737374231.png"
                                alt="Premium Property"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent flex flex-col justify-end p-6">
                                <span className="text-brand-gold font-bold text-xs uppercase tracking-wider mb-1">Limited Time</span>
                                <p className="text-white font-bold">Exclusive Offline Inventory</p>
                            </div>
                        </div>

                        {/* Content side */}
                        <div className="p-8 md:p-10 w-full md:w-7/12 flex flex-col justify-center">
                            <h2 className="text-3xl font-heading font-bold text-brand-navy mb-4 leading-tight">
                                Wait! Don't leave without the <span className="text-brand-gold">Best Deals</span>.
                            </h2>
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Many of our most premium and high-ROI properties in Ahmedabad are never listed publicly. Get access to our exclusive offline portfolio today.
                            </p>

                            <div className="space-y-4">
                                <a
                                    href="tel:9824040239"
                                    className="block w-full bg-brand-navy text-white text-center py-4 rounded-xl font-bold text-lg hover:bg-brand-gold hover:text-brand-navy transition-colors flex items-center justify-center gap-2"
                                >
                                    Call Dipesh Shah Now
                                </a>

                                <Link
                                    to="contact"
                                    smooth={true}
                                    duration={500}
                                    onClick={() => setIsVisible(false)}
                                    className="block w-full text-center py-3 text-brand-navy font-bold border-2 border-brand-navy rounded-xl hover:bg-gray-50 transition-colors cursor-pointer flex items-center justify-center gap-2"
                                >
                                    I'll leave a message <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ExitIntentPopup;
