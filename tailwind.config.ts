import type { Config } from 'tailwindcss';
export default {content:['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],theme:{extend:{colors:{terra:'#C1663F',sand:'#EADBC8',cream:'#FAF6F0',ink:'#2E2420'},fontFamily:{sans:['var(--font-dm)','sans-serif'],serif:['var(--font-cormorant)','Georgia','serif']}}},plugins:[]} satisfies Config;
