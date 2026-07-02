import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16191d',
        paper: '#f6f7f4',
        line: '#d8ded8',
        moss: '#235241',
        lime: '#d9f99d',
        gold: '#b7832f',
        clay: '#b85042',
        slate: '#4d5b66'
      }
    }
  },
  plugins: []
};

export default config;
