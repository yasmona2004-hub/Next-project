import type { NextConfig } from "next";
import { hostname } from "os";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[{
      protocol:'https',
      hostname:'ecommerce.routemisr.com',
      pathname:'/Route-Academy-*/*'
    }]
  }
};

export default nextConfig;
