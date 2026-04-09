import ReactSlider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

// Workaround for Vite CJS default export issue
const Slider = (ReactSlider as any).default || ReactSlider;

const testimonials = [
    {
        name: "Rahul Shah",
        location: "Satellite",
        text: "Got the best deal in just 2 days! The Khushi team understood exactly what we were looking for. No time wasted, just perfect execution.",
        rating: 5,
        gender: "male"
    },
    {
        name: "Priya Patel",
        location: "SG Highway",
        text: "Their end-to-end support is genuine. From property visits to loan approval and legal registry, Dipesh bhai handled everything flawlessly.",
        rating: 5,
        gender: "female"
    },
    {
        name: "Amit Desai",
        location: "Bopal",
        text: "Transparency is rare in real estate, but Khushi Estate proved me wrong. Best price guarantee, zero hidden fees.",
        rating: 5,
        gender: "male"
    },
    {
        name: "Sneha Mehta",
        location: "Prahlad Nagar",
        text: "Moved here from Mumbai and was worried about finding the right commercial space. They made it a breeze. Highly recommended!",
        rating: 5,
        gender: "female"
    }
];

const Testimonials = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 4000,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 640,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    return (
        <section className="py-20 bg-brand-bg relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-brand-gold font-bold tracking-wider uppercase mb-2"
                    >
                        Client Reviews
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-4"
                    >
                        What Our Clients Say
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center gap-2"
                    >
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                        </div>
                        <span className="font-bold text-brand-navy">4.8/5</span>
                        <span className="text-gray-500">| Trusted by 500+ families</span>
                    </motion.div>
                </div>

                <div className="testimonial-slider-container pb-10">
                    <Slider {...settings}>
                        {testimonials.map((t, idx) => (
                            <div key={idx} className="px-4 py-6">
                                <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-gray-50 h-full flex flex-col">
                                    <div className="flex text-yellow-400 mb-6">
                                        {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                                    </div>
                                    <p className="text-gray-600 italic mb-8 flex-grow leading-relaxed">
                                        "{t.text}"
                                    </p>
                                    <div className="flex items-center gap-4 mt-auto">
                                        <div className="w-12 h-12 rounded-full bg-brand-bg flex items-center justify-center overflow-hidden border border-gray-200">
                                            <img
                                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.name}`}
                                                alt={t.name}
                                                className="w-10 h-10"
                                            />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-brand-navy">{t.name}</h4>
                                            <p className="text-brand-gold text-sm font-medium">{t.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>

            <style>{`
        .slick-dots li button:before {
          color: #0A2540;
          font-size: 10px;
        }
        .slick-dots li.slick-active button:before {
          color: #C9A14A;
        }
      `}</style>
        </section>
    );
};

export default Testimonials;
