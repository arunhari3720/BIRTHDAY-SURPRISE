/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Dancing Script"', 'cursive'],
        body: ['"Nunito"', 'sans-serif'],
      },
      colors: {
        candy: {
          pink: '#ff6b9d',
          purple: '#c44dff',
          yellow: '#ffd700',
          orange: '#ff8c42',
          blue: '#4dc8ff',
          green: '#51e98c',
        },
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float-up': 'floatUp 3s ease-out forwards',
        'title-pop': 'titlePop 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'twinkle': 'twinkle 2s alternate infinite',
        'balloon': 'balloonFloat linear infinite',
        'knife': 'knife 1s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.5s ease 0.5s both',
        'spin-slow': 'spin 8s linear infinite',
        'bounce-soft': 'bounceSoft 2s ease-in-out infinite',
        'flame': 'flame 0.8s ease-in-out alternate infinite',
        'ring-expand': 'ringExpand 2s ease-out infinite',
        'slide-up': 'slideUp 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'confetti-fall': 'confettiFall linear forwards',
        'wish-in': 'wishIn 0.4s ease forwards',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 8px rgba(255,107,157,0.2), 0 0 40px rgba(255,107,157,0.4)' },
          '50%': { boxShadow: '0 0 0 16px rgba(255,107,157,0.1), 0 0 60px rgba(255,107,157,0.6)' },
        },
        floatUp: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-150px) rotate(360deg)', opacity: '0' },
        },
        titlePop: {
          '0%': { transform: 'scale(0) rotate(-10deg)', opacity: '0' },
          '100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
        },
        twinkle: {
          '0%': { opacity: '0.2', transform: 'scale(1)' },
          '100%': { opacity: '1', transform: 'scale(1.4)' },
        },
        balloonFloat: {
          '0%': { transform: 'translateY(110vh) rotate(-5deg)' },
          '50%': { transform: 'translateY(50vh) rotate(5deg)' },
          '100%': { transform: 'translateY(-10vh) rotate(-5deg)' },
        },
        knife: {
          '0%': { transform: 'rotate(-30deg) translateY(-30px)' },
          '50%': { transform: 'rotate(10deg) translateY(10px)' },
          '100%': { transform: 'rotate(-30deg) translateY(-30px)' },
        },
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        flame: {
          '0%': { transform: 'scaleX(1) scaleY(1)' },
          '100%': { transform: 'scaleX(0.85) scaleY(1.1)' },
        },
        ringExpand: {
          '0%': { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(3)', opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-20px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.3' },
        },
        wishIn: {
          'from': { opacity: '0', transform: 'translateY(8px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
