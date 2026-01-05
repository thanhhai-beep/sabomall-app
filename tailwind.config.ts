import type { Config } from "tailwindcss"

const config: Config = {
  important: true,
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/component/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto, system-ui, sans-serif"],
        simSun: ["SimSun, sans-serif"],
      },
      colors: {
        primary: "#FF4000",
        primary2: "#FFCE64",
        primary3: "#F9471B",

        orange_900: "#DF3700",
        orange_800: "#FF4000",
        orange_600: "#FF7500",
        orange_700: "#FF5D27",
        orange_400: "#F1C3B4",
        orange_300: "#FFE3DA",
        orange_200: "#FFEDEF",
        orange_100: "#FFF9EA",
        orange_50: "#ff40001a",

        gray_900: "#1A1A1A",
        gray_850: "#27303A",
        gray_800: "#8A8A8A2E",
        gray_750: "#666666",
        gray_700: "#5A5A5A",
        gray_650: "#F3F3F3",
        gray_600: "#7D7E7E",
        gray_500: "#888888",
        gray_400: "#888891",
        gray_350: "#999999",
        gray_300: "#B1B1B1",
        gray_200: "#C0C0C0",
        gray_100: "#F9F9FA",
        gray_50: "#F6F6F6",

        neutral_900: "#111111",
        neutral_800: "#333333",
        neutral_700: "#5E5E5E",
        neutral_400: "#C0C0C0",
        neutral_300: "#EBEBEB",
        neutral_200: "#F1F1F1",
        neutral_100: "#F7F7F7",

        green_900: "#3AA175",
        green_700: "#4DD69C",
        green_500: "#7DCEA0",
        green_400: "#007574",
        green_100: "#EEFBF6",
        green_50: "#EBF6F1",

        blue_900: "#006DFF",
        blue_800: "#1890FF",
        blue_700: "#339DFF",
        blue_100: "#E2EDF8",
        blue_50: "#EDF3F7",

        yellow_1000: "#E8A008",
        yellow_950: "#CB8C00",
        yellow_900: "#F2AD15",
        yellow_800: "#FFD77E",
        yellow_700: "#FDB924",
        yellow_600: "#FFF3D4",
        yellow_500: "#FDC750",
        yellow_400: "#FFCC7F",
        yellow_300: "#FFFFE5",
        yellow_200: "#FFF0E1",
        yellow_100: "#FFF9EA",

        red_900: "#FF1C00",
        red_800: "#EA2A3F",
        red_700: "#FF4559",
        red_500: "#FF6A7A",
        red_400: "#CD5E77",

        black_900: "#222222",

        teal_700: "#107EA2",
        teal_900: "#007574",
        teal_800: "#007574",

        purple_100: "#377DBD",

        pink_50: "#FEEDE8",

        gray_2_400: "#7d7e7e",

        red_ribbon_600: "#ea2a3f",
        "coral-red": {
          "500": "#ff4d4f",
        },
        "wax-flower": {
          "50": "#fef5f2",
          "70": "#ffece5",
          "100": "#ffe9e1",
          "200": "#ffd6c8",
          "300": "#ffc6b3",
          "400": "#fd906c",
          "500": "#f56c3e",
          "600": "#e25120",
          "700": "#be4117",
          "800": "#9d3917",
          "900": "#82341a",
          "950": "#471808",
        },

        alabaster: {
          "50": "#fafafa",
          "100": "#efefef",
          "200": "#dcdcdc",
          "300": "#bdbdbd",
          "400": "#989898",
          "500": "#7c7c7c",
          "600": "#656565",
          "700": "#525252",
          "800": "#464646",
          "900": "#3d3d3d",
          "950": "#292929",
        },
      },
      boxShadow: {
        boxShadow_1: "0px 2px 20px 0px rgba(0, 0, 0, 0.10)",
        boxShadow_2: "0px -11px 25px 0px rgba(17, 17, 17, 0.08)",
        boxShadow_3: "0px 2px 20px 0px rgba(0, 0, 0, 0.10)",
        boxShadow_4: "0px 2px 20px 0px rgba(0, 0, 0, 0.1)",
        boxShadow_5: "0px -1px 6px 0px rgba(16, 24, 40, 0.10)",
      },
      backgroundImage: {
        // https://www.joshwcomeau.com/gradient-generator?colors=ffffff|ececed|f1f1f3&angle=180&colorMode=lrgb&precision=8&easingCurve=0.25|0.75|0.75|0.25
        default:
          "linear-gradient( 180deg, hsl(0deg 0% 100%) 0%, hsl(240deg 3% 99%) 10%, hsl(240deg 3% 97%) 20%, hsl(240deg 3% 96%) 30%, hsl(240deg 3% 94%) 40%, hsl(240deg 3% 93%) 50%, hsl(240deg 3% 93%) 60%, hsl(240deg 4% 94%) 70%, hsl(240deg 5% 94%) 80%, hsl(240deg 6% 94%) 90%, hsl(240deg 8% 95%) 100% )",
        "pink-default":
          "linear-gradient( 180deg, hsl(16deg 100% 95%) 0%, hsl(16deg 100% 95%) 9%, hsl(16deg 100% 96%) 15%, hsl(16deg 100% 97%) 20%, hsl(16deg 100% 97%) 25%, hsl(16deg 100% 98%) 31%, hsl(16deg 100% 98%) 38%, hsl(16deg 100% 99%) 48%, hsl(16deg 100% 99%) 63%, hsl(0deg 0% 100%) 100% )",
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
}
export default config
