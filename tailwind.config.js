export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    navy: '#0B1121', // Deeper premium midnight blue
                    gold: '#D4AF37', // True metallic luxury gold
                    bg: '#FAFAFA' // Crisp elegant background
                }
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            boxShadow: {
                'glass': '0 8px 32px rgba(0, 0, 0, 0.04)',
                'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.2)',
            }
        },
    },
    plugins: [],
}
