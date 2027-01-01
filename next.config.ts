import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
    remotePatterns:[
      {
        protocol:"https",
        hostname:"avatars.githubusercontent.com",
        port:'',
        pathname:"/**"
      },
      {
        protocol:"https",
        hostname:"lh3.googleusercontent.com",
        port:'',
        pathname:"/**"
      }
    ]
  },
  async headers() {
    return [
      {
        // Only apply cross-origin isolation to the playground (needed for SharedArrayBuffer/WASM)
        // Applying to all routes triggers an unwanted browser permission popup
        source: '/playground/:path*',
        headers: [
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Embedder-Policy',
            value: 'require-corp',
          },
        ],
      },
    ];
  },
  reactStrictMode:false,
  outputFileTracingIncludes: {
    '/api/template/[id]': ['./vibecode-starters/**/*'],
  },
};

export default nextConfig;
