import { Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-scroll';

const Footer = () => {
    return (
        <footer id="contact" className="bg-[#041527] text-white pt-20 pb-10 border-t-4 border-brand-gold">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Col */}
                    <div className="lg:col-span-1">
                        <span className="text-2xl font-heading font-bold text-white mb-6 inline-block">
                            Khushi <span className="text-brand-gold">Estate</span>
                        </span>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Ahmedabad's most trusted real estate consultancy. Delivering genuine properties, best prices, and complete peace of mind.
                        </p>
                        <div className="flex gap-4 font-bold text-sm">
                            <a href="#" className="hover:text-brand-gold transition-colors">Facebook</a>
                            <a href="#" className="hover:text-brand-gold transition-colors">Instagram</a>
                            <a href="#" className="hover:text-brand-gold transition-colors">Twitter</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><Link to="hero" smooth={true} className="hover:text-brand-gold cursor-pointer transition-colors">Home</Link></li>
                            <li><Link to="properties" smooth={true} className="hover:text-brand-gold cursor-pointer transition-colors">Featured Properties</Link></li>
                            <li><Link to="projects" smooth={true} className="hover:text-brand-gold cursor-pointer transition-colors">Luxury Projects</Link></li>
                            <li><Link to="why-us" smooth={true} className="hover:text-brand-gold cursor-pointer transition-colors">Why Choose Us</Link></li>
                            <li><a href="#" className="hover:text-brand-gold cursor-pointer transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    {/* Properties */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Properties</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><a href="#" className="hover:text-brand-gold transition-colors">Flats in SG Highway</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors">Villas in Bopal</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors">Commercial in Prahlad Nagar</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors">Plots in Gota</a></li>
                            <li><a href="#" className="hover:text-brand-gold transition-colors">Properties for Rent</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin className="text-brand-gold mt-1 shrink-0" size={20} />
                                <span>Khushi Real Estate, SG Highway, Ahmedabad, Gujarat, India</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="text-brand-gold shrink-0" size={20} />
                                <a href="tel:9824040239" className="hover:text-brand-gold transition-colors text-lg font-medium">+91 98240 40239</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="text-brand-gold shrink-0" size={20} />
                                <a href="mailto:info@khushiestate.com" className="hover:text-brand-gold transition-colors">info@khushiestate.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Khushi Real Estate. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                        Built with <span className="text-red-500">♥</span> for Ahmedabad Property Buyers
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
