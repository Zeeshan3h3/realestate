import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
    {
        title: 'Luxury Residences in SG Highway',
        image: '/assets/hero_bg_ahmedabad_1775737284270.png',
        tag: 'Ultra Premium',
    },
    {
        title: 'Premium Villas in Bopal',
        image: '/assets/prop_villa_bopal_1775737322169.png',
        tag: 'Ready to Move',
    },
    {
        title: 'Modern Workspaces in Prahlad Nagar',
        image: '/assets/prop_office_1775737340805.png',
        tag: 'Commercial',
    }
];

const ProjectShowcase = () => {
    return (
        <section id="projects" className="py-20 bg-brand-navy text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-brand-gold font-bold tracking-wider uppercase mb-2"
                        >
                            Aspiration Selling
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-heading font-bold leading-tight"
                        >
                            Discover Landmark Projects in Ahmedabad
                        </motion.h2>
                    </div>
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-shrink-0 text-brand-gold font-bold flex items-center gap-2 hover:text-white transition-colors"
                    >
                        Explore All Projects <ArrowRight size={20} />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[500px]">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            className={`relative rounded-3xl overflow-hidden group cursor-pointer ${idx === 0 ? 'lg:col-span-2' : 'lg:col-span-1'} ${idx > 0 ? 'h-[300px] lg:h-auto' : 'h-[400px] lg:h-auto'}`}
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent"></div>

                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <span className="bg-brand-gold text-brand-navy font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wide w-max mb-4">
                                    {project.tag}
                                </span>
                                <h3 className="text-2xl md:text-3xl font-heading font-bold mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">
                                    {project.title}
                                </h3>
                                <div className="w-10 h-1 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:-translate-y-2"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectShowcase;
