/** @type {import('next').NextConfig} */

const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: false,
  swcMinify: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
        port: "",
        pathname: "/**",
      },
    ],
  },
  compiler: {
    styledComponents: true,
    removeConsole: process.env.NODE_ENV === "production",
  },
  async redirects() {
    return [
      {
        source: "/selloffer/:slug",
        destination: "/search/:slug",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Document-Policy",
            value: "js-profiling",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin', //'same-origin-allow-popups' 'same-origin',
          },
        ],
      },
    ]
  },
  //skipMiddlewareUrlNormalize: true,
  transpilePackages: [
    "@react-spectrum/avatar",
    "@react-spectrum/button",
    "@react-spectrum/checkbox",
    "@react-spectrum/dialog",
    "@react-spectrum/divider",
    "@react-spectrum/layout",
    "@react-spectrum/menu",
    "@react-spectrum/progress",
    "@react-spectrum/provider",
    "@react-spectrum/radio",
    "@react-spectrum/switch",
    "@react-spectrum/tabs",
    "@react-spectrum/text",
    "@react-spectrum/theme-default",
    "@react-spectrum/tooltip",
    "@react-spectrum/view",
  ],
}

module.exports = nextConfig
