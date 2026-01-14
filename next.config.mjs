/** @type {import('next').NextConfig} */
const nextConfig = {
    webpack: (config, { isServer }) => {
        // Fix for pdf.js worker
        config.resolve.alias = {
            ...config.resolve.alias,
            canvas: false,
        };
        config.resolve.fallback = {
            ...config.resolve.fallback,
            fs: false,
            path: false,
            stream: false,
            crypto: false,
            canvas: false,
        };

        // Handle PDF.js worker file
        config.module.rules.push({
            test: /pdf\.worker\.(min\.)?js/,
            type: "asset/resource",
            generator: {
                filename: "static/worker/[hash][ext][query]",
            },
        });

        return config;
    },
};

export default nextConfig;
