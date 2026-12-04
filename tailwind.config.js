/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#F7F3EA',
        'cream-deep': '#EFE7D6',
        ink: '#0B1220',
        brandBlue: '#0549a4',
        'brandBlue-deep': '#03346F',
        brandGreen: '#038213',
        'brandGreen-deep': '#025C0E',
        brandRed: '#FA0E0E',
        'brandRed-deep': '#B70808',
        brandYellow: '#ffda15',
      },
      boxShadow: {
        'icon-blue':
          '0 14px 28px -8px rgba(5, 73, 164, 0.45), inset 0 2px 4px rgba(255,255,255,0.45)',
        'icon-green':
          '0 14px 28px -8px rgba(3, 130, 19, 0.45), inset 0 2px 4px rgba(255,255,255,0.45)',
        'icon-red':
          '0 14px 28px -8px rgba(250, 14, 14, 0.45), inset 0 2px 4px rgba(255,255,255,0.45)',
        'icon-yellow':
          '0 14px 28px -8px rgba(255, 218, 21, 0.55), inset 0 2px 6px rgba(255,255,255,0.75)',
        'soft-bento':
          '0 2px 0 rgba(11,18,32,0.03), 0 20px 44px -28px rgba(5,73,164,0.35)',
        card: '0 1px 0 rgba(11,18,32,0.04), 0 14px 34px -22px rgba(11,18,32,0.22)',
        mockup:
          '0 30px 50px -22px rgba(5,73,164,0.45), 0 12px 18px -12px rgba(11,18,32,0.28)',
        cutout: '6px 6px 0 0 #0B1220',
      },
      backgroundImage: {
        'grad-editorial':
          'linear-gradient(118deg, #0549a4 0%, #0549a4 48%, #ffda15 100%)',
        'grad-solar':
          'linear-gradient(120deg, #ffda15 0%, #ff9d0a 42%, #FA0E0E 100%)',
        'grad-deep': 'linear-gradient(135deg, #0549a4 0%, #038213 100%)',
        'grad-night': 'linear-gradient(145deg, #0549a4 0%, #0B1220 100%)',
        'grad-cream': 'linear-gradient(180deg, #FCF9F2 0%, #F7F3EA 100%)',
        'grad-blueprint':
          'radial-gradient(circle at 1px 1px, rgba(5,73,164,0.16) 1px, transparent 0)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
}
