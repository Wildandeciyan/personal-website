import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Foto profil yang diunggah lewat admin disimpan di Supabase Storage.
    remotePatterns: [{ protocol: "https", hostname: "**.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
};

export default nextConfig;
