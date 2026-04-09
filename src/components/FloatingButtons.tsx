import { useState, useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingButtons = () => {
    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        // Show WhatsApp popup after 8 seconds
        const timer = setTimeout(() => {
            setShowPopup(true);
        }, 8000);
        return () => clearTimeout(timer);
    }, []);

    const whatsappLink = "https://wa.me/919824040239?text=Hi%2C%20I%20am%20interested%20in%20properties%20in%20Ahmedabad";

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
            <div className="max-w-screen-2xl mx-auto px-4 pb-6 flex justify-between items-end relative">

                {/* Call Button (Mobile Only) */}
                <a
                    href="tel:9824040239"
                    className="md:hidden pointer-events-auto bg-brand-navy text-white p-4 rounded-full shadow-[0_4px_20px_rgba(10,37,64,0.3)] hover:bg-brand-gold transition-colors flex items-center justify-center animate-bounce"
                    aria-label="Call Khushi Real Estate"
                >
                    <Phone size={24} />
                </a>

                <div className="md:block hidden"></div> {/* Spacer for desktop */}

                {/* WhatsApp Button + Popup wrapper */}
                <div className="relative pointer-events-auto flex flex-col items-end">

                    <AnimatePresence>
                        {showPopup && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                                className="bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 mb-4 w-64 absolute bottom-full right-0"
                            >
                                <button
                                    onClick={() => setShowPopup(false)}
                                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                                >
                                    <X size={16} />
                                </button>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm">Dipesh Shah</h4>
                                        <p className="text-xs text-green-500 font-medium">Typically replies in mins</p>
                                    </div>
                                </div>
                                <p className="text-sm text-gray-600 mb-3 bg-gray-50 p-2 rounded-lg rounded-tl-none">
                                    Hi there! Looking for exclusive real estate deals in Ahmedabad? Let's chat.
                                </p>
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => setShowPopup(false)}
                                    className="block w-full text-center bg-[#25D366] text-white py-2 rounded-xl text-sm font-bold hover:bg-[#1ebd5a] transition-colors"
                                >
                                    Chat on WhatsApp
                                </a>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform flex items-center justify-center relative overflow-hidden group animate-pulse-slow"
                        aria-label="WhatsApp Khushi Real Estate"
                    >
                        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-8 h-8 filter brightness-0 invert" style={{ WebkitFilter: 'brightness(0) invert(1)' }} />
                    </a>
                </div>

            </div>
        </div>
    );
};

export default FloatingButtons;
