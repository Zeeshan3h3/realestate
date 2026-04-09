import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Link } from 'react-scroll';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'hero' },
        { name: 'Properties', to: 'properties' },
        { name: 'Why Us', to: 'why-us' },
        { name: 'Projects', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass shadow-sm py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 cursor-pointer">
                        <Link to="hero" smooth={true} duration={500}>
                            <div className="flex items-center gap-2">
                                <span className={`text-2xl font-heading font-bold transition-colors ${isScrolled ? 'text-brand-navy' : 'text-white'}`}>
                                    Khushi <span className="text-brand-gold">Estate</span>
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className={`font-sans font-medium cursor-pointer transition-colors ${isScrolled ? 'text-brand-navy hover:text-brand-gold' : 'text-white hover:text-brand-gold'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <a
                            href="tel:9824040239"
                            className="bg-brand-navy text-white px-5 py-2.5 rounded-full font-medium flex items-center gap-2 hover:bg-brand-gold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
                        >
                            <Phone size={18} />
                            Call Now
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={isScrolled ? 'text-brand-navy' : 'text-white'}
                        >
                            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden glass absolute top-full left-0 w-full border-t border-gray-100 shadow-xl py-4">
                    <div className="flex flex-col px-4 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={500}
                                offset={-70}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-brand-navy font-medium text-lg py-2 border-b border-gray-100"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:9824040239"
                            className="bg-brand-navy text-white text-center py-3 rounded-xl font-medium mt-4 flex items-center justify-center gap-2"
                        >
                            <Phone size={20} />
                            +91 98240 40239
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
