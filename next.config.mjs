/** @type {import('next').NextConfig} */
const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        domains: ['images.unsplash.com', 'pixabay.com', 'images.ctfassets.net'],
    },
}
export default nextConfig;
