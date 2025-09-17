import type { Config } from "tailwindcss"

const config: Config = {
  prefix: "",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blue: {
          light: "hsl(200 75% 85%)",
          soft: "#fff",
        },
        rose: {
          light: "hsl(340 85% 95%)",
        },
        cream: "hsl(45 30% 96%)",
      },
    },
  },
}

export default config
