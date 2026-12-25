const CORS_ORIGINS = process.env.CORS_ORIGINS

const securityHeaders = [
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  // SAMEORIGIN + frame-ancestors 'self' prevents this site (including the lead
  // capture chat form) from being iframed by third-party origins (clickjacking).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
]

// Only advertise CORS headers when an explicit allow-list origin is configured.
// A wildcard origin must never be paired with Allow-Credentials: true, so by
// default (no CORS_ORIGINS) we simply omit these headers and rely on same-origin.
const corsHeaders = CORS_ORIGINS
  ? [
      { key: "Access-Control-Allow-Origin", value: CORS_ORIGINS },
      { key: "Access-Control-Allow-Credentials", value: "true" },
      { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, DELETE, OPTIONS" },
      { key: "Access-Control-Allow-Headers", value: "Content-Type, Authorization" },
    ]
  : []

const nextConfig = {
  output: 'standalone',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'avatars.githubusercontent.com', pathname: '/**' },
    ],
  },
  // Renamed from experimental.serverComponentsExternalPackages in Next 15
  serverExternalPackages: ['mongodb'],
  async redirects() {
    return ['agile-consulting', 'change-management'].map(slug => ({
      source: '/expertise/' + slug,
      destination: '/' + slug,
      permanent: true,
    }))
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [...securityHeaders, ...corsHeaders],
      },
    ];
  },
};

module.exports = nextConfig;
