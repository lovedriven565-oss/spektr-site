/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
              "colors": {
                      "on-tertiary-container": "#ffaa8a",
                      "tertiary-container": "#8b2e01",
                      "on-error": "#ffffff",
                      "outline": "#737784",
                      "surface-tint": "#2559bd",
                      "on-tertiary-fixed": "#380d00",
                      "surface-variant": "#dce1fb",
                      "secondary-container": "#6bfe9c",
                      "on-tertiary-fixed-variant": "#802900",
                      "surface-bright": "#faf8ff",
                      "background": "#faf8ff",
                      "surface-container-highest": "#dce1fb",
                      "on-secondary-container": "#00743a",
                      "surface": "#faf8ff",
                      "on-surface-variant": "#434653",
                      "outline-variant": "#c3c6d5",
                      "on-background": "#151b2d",
                      "on-secondary": "#ffffff",
                      "inverse-primary": "#b1c5ff",
                      "accent-warning": "#F59E0B",
                      "tertiary-fixed-dim": "#ffb59a",
                      "secondary-fixed-dim": "#4ae183",
                      "on-primary": "#ffffff",
                      "primary-fixed-dim": "#b1c5ff",
                      "surface-container": "#eaedff",
                      "on-primary-fixed": "#001946",
                      "surface-container-low": "#f2f3ff",
                      "primary": "#00327d",
                      "on-error-container": "#93000a",
                      "tertiary-fixed": "#ffdbcf",
                      "surface-white": "#FFFFFF",
                      "on-surface": "#151b2d",
                      "on-primary-fixed-variant": "#00419e",
                      "surface-dim": "#d4d9f2",
                      "inverse-surface": "#2a3043",
                      "error-container": "#ffdad6",
                      "border-subtle": "#E5E7EB",
                      "secondary": "#006d37",
                      "on-secondary-fixed": "#00210c",
                      "surface-container-lowest": "#ffffff",
                      "inverse-on-surface": "#eef0ff",
                      "tertiary": "#651f00",
                      "on-tertiary": "#ffffff",
                      "primary-fixed": "#dae2ff",
                      "error": "#ba1a1a",
                      "secondary-fixed": "#6bfe9c",
                      "text-muted": "#94A3B8",
                      "primary-container": "#0047ab",
                      "on-secondary-fixed-variant": "#005228",
                      "surface-container-high": "#e3e7ff",
                      "on-primary-container": "#a5bdff"
              },
              "borderRadius": {
                      "DEFAULT": "0.125rem",
                      "lg": "0.25rem",
                      "xl": "0.5rem",
                      "full": "0.75rem"
              },
              "spacing": {
                      "gutter": "32px",
                      "stack-sm": "8px",
                      "section-gap": "120px",
                      "container-max": "1280px",
                      "margin-mobile": "20px",
                      "stack-md": "16px",
                      "margin-desktop": "64px",
                      "stack-lg": "32px"
              },
              "fontFamily": {
                      "headline-md": [
                              "Inter"
                      ],
                      "headline-lg": [
                              "Inter"
                      ],
                      "body-md": [
                              "Inter"
                      ],
                      "body-lg": [
                              "Inter"
                      ],
                      "display-xl-mobile": [
                              "Inter"
                      ],
                      "label-caps": [
                              "Inter"
                      ],
                      "display-xl": [
                              "Inter"
                      ]
              },
              "fontSize": {
                      "headline-md": [
                              "24px",
                              {
                                      "lineHeight": "32px",
                                      "letterSpacing": "-0.01em",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-lg": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "28px",
                                      "letterSpacing": "0.01em",
                                      "fontWeight": "400"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "32px",
                                      "letterSpacing": "0.01em",
                                      "fontWeight": "400"
                              }
                      ],
                      "display-xl-mobile": [
                              "40px",
                              {
                                      "lineHeight": "48px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "800"
                              }
                      ],
                      "label-caps": [
                              "12px",
                              {
                                      "lineHeight": "16px",
                                      "letterSpacing": "0.1em",
                                      "fontWeight": "700"
                              }
                      ],
                      "display-xl": [
                              "72px",
                              {
                                      "lineHeight": "80px",
                                      "letterSpacing": "-0.04em",
                                      "fontWeight": "800"
                              }
                      ]
              }
    },
  },
  plugins: [],
}
