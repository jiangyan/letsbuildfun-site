/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV === 'development'

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
    ],
    // Short cache in dev for quick iteration, long cache in production for performance
    minimumCacheTTL: isDev ? 0 : 60 * 60 * 24 * 30, // 0 in dev, 30 days in prod
  },
}

export default nextConfig
