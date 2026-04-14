import { defineConfig, loadEnv } from "vite";

export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const target = env.VITE_API_URL || "http://localhost:4000";

  return defineConfig({
    server: {
      proxy: {
        "/auth": {
          target,
          changeOrigin: true,
          secure: false,
          rewrite: (p) => p.replace(/^\/auth/, "/auth"),
        },
      },
    },
  });
};
