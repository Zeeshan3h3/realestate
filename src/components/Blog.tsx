import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';

const articles = [
    {
        title: 'Best Areas to Buy Property in Ahmedabad (2026)',
        excerpt: 'An in-depth analysis of the top 5 areas in Ahmedabad offering the highest ROI and lifestyle benefits for real estate investors and homebuyers.',
        image: '/assets/blog_skyline_1775737391906.png',
        date: 'Apr 05, 2026',
        author: 'Dipesh Shah'
    },
    {
        title: 'Ahmedabad Real Estate Investment Guide',
        excerpt: 'Understand the current market trends, infrastructure developments, and upcoming projects that are shaping the future of Ahmedabad real estate.',
        image: '/assets/blog_investment_1775737429339.png',
        date: 'Mar 28, 2026',
        author: 'Khushi Desk'
    },
    {
        title: 'Buy vs Rent in Ahmedabad: What makes sense?',
        excerpt: 'A comprehensive financial breakdown of the buy vs rent dilemma specifically tailored for the booming Ahmedabad property market.',
        image: '/assets/blog_buy_rent_1775737459802.png',
        date: 'Mar 15, 2026',
        author: 'Dipesh Shah'
    }
];

const Blog = () => {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-brand-gold font-bold tracking-wider uppercase mb-2"
                        >
                            Market Insights
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl md:text-5xl font-heading font-bold text-brand-navy leading-tight"
                        >
                            Real Estate Guides & News
                        </motion.h2>
                    </div>
                    <motion.button
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-shrink-0 text-brand-navy font-bold flex items-center gap-2 hover:text-brand-gold transition-colors"
                    >
                        View All Articles <ArrowRight size={20} />
                    </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles.map((article, idx) => (
                        <motion.article
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="rounded-2xl overflow-hidden mb-6 h-60 relative shadow-md">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="flex items-center gap-4 text-xs text-gray-500 font-medium mb-3">
                                <span className="flex items-center gap-1"><Calendar size={14} /> {article.date}</span>
                                <span className="flex items-center gap-1"><User size={14} /> {article.author}</span>
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">
                                {article.title}
                            </h3>
                            <p className="text-gray-600 line-clamp-3 mb-4">
                                {article.excerpt}
                            </p>
                            <span className="text-brand-navy font-bold flex items-center gap-2 group-hover:text-brand-gold transition-colors text-sm">
                                Read Full Article <ArrowRight size={16} />
                            </span>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
