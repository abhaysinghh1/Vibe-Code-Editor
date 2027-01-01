/** @type {import('next').NextConfig} */
const nextConfig = {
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
        // Apply cross-origin isolation to all routes so SPA navigations from /dashboard
        // to /playground/[id] keep self.crossOriginIsolated === true for SharedArrayBuffer/WebContainers
        source: '/:path*',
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
