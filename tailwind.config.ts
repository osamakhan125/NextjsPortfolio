import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      
        // ink: "#0e1116",       // near-black background
        // paper: "#f5f3ee",     // off-white text on dark bg
        // accent: "#7cf29c",    // signature terminal-green accent
        // muted: "#8a8f98",     // secondary text
        // line: "#232830",  
        //     // hairline borders

        colors: {
  ink: "#111318",       // deep slate gray background
  paper: "#e8e9ec",     // soft off-white text
  accent: "#7cf29c",    // your accent green
  muted: "#9498a3",     // secondary text, slightly cooler gray
  line: "#2a2d34",      // hairline borders
},
    

      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
