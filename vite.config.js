import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  // ✅ Explicitly load env
  const env = loadEnv(mode, process.cwd(), "");

  const cgApiKey = env.VITE_COINGECKO_API_KEY;

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        "/cg": {
          target: "https://api.coingecko.com",
          changeOrigin: true,
          rewrite: path => path.replace(/^\/cg/, ""),
          headers: cgApiKey
            ? {
                "x-cg-demo-api-key": cgApiKey
              }
            : {}
        }
      }
    }
  };
});
