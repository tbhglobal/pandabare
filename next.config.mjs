/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      // Retired product page that Google still has indexed
      { source: "/comfort-kit", destination: "/gift-packs/", permanent: true },
      { source: "/comfort-kit/", destination: "/gift-packs/", permanent: true },
      // Old WordPress shop URLs still listed in search results
      { source: "/product/:slug(.*ankle.*){/}?", destination: "/products/ankle-hugger/", permanent: true },
      { source: "/product/:slug(.*crew.*){/}?", destination: "/products/crew-sock/", permanent: true },
      { source: "/product/:slug(.*wrist.*){/}?", destination: "/products/wristy/", permanent: true },
      { source: "/product-tag/:slug(.*ankle.*){/}?", destination: "/products/ankle-hugger/", permanent: true },
      { source: "/product-tag/:slug(.*crew.*){/}?", destination: "/products/crew-sock/", permanent: true },
      { source: "/product-tag/:slug(.*wrist.*){/}?", destination: "/products/wristy/", permanent: true },
      { source: "/product-tag/:slug{/}?", destination: "/socks/", permanent: true },
      { source: "/product-category/:slug(.*wrist.*){/}?", destination: "/products/wristy/", permanent: true },
      { source: "/product-category/:slug{/}?", destination: "/socks/", permanent: true },
      { source: "/bamboo-socks{/}?", destination: "/socks/", permanent: true },
      { source: "/shop{/}?", destination: "/socks/", permanent: true },
    ];
  },
};
export default nextConfig;
