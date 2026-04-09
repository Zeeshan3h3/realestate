import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertySearch from './components/PropertySearch';
import FeaturedProperties from './components/FeaturedProperties';
import WhyChooseUs from './components/WhyChooseUs';
import ProjectShowcase from './components/ProjectShowcase';
import Testimonials from './components/Testimonials';
import LeadCapture from './components/LeadCapture';
import About from './components/About';
import LocationCoverage from './components/LocationCoverage';
import Blog from './components/Blog';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import ExitIntentPopup from './components/ExitIntentPopup';

function App() {
    return (
        <div className="min-h-screen bg-brand-bg font-sans selection:bg-brand-gold selection:text-brand-navy">
            <Navbar />
            <Hero />
            <PropertySearch />
            <FeaturedProperties />
            <WhyChooseUs />
            <ProjectShowcase />
            <Testimonials />
            <LeadCapture />
            <About />
            <LocationCoverage />
            <Blog />
            <Footer />

            {/* Global Conversion Optimizations */}
            <FloatingButtons />
            <ExitIntentPopup />
        </div>
    );
}

export default App;
