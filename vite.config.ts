import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import path from 'path'

export default ({ mode }: any) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd()) };
  return defineConfig({
    plugins: [react()],
    resolve: {
      alias: {
        '@assets': path.resolve(__dirname, 'src/assets'),
        '@components': path.resolve(__dirname, 'src/components'),
        '@contants': path.resolve(__dirname, 'src/contants'),
        '@context': path.resolve(__dirname, 'src/context'),
        '@enums': path.resolve(__dirname, 'src/enums'),
        '@hooks': path.resolve(__dirname, 'src/hooks'),
        '@layout': path.resolve(__dirname, 'src/layout'),
        '@locales': path.resolve(__dirname, 'src/locales'),
        '@screens': path.resolve(__dirname, 'src/screens'),
        '@services': path.resolve(__dirname, 'src/services'),
        '@stores': path.resolve(__dirname, 'src/stores'),
        '@theme': path.resolve(__dirname, '/src/theme'),
        '@utils': path.resolve(__dirname, 'src/utils'),
        '@router': path.resolve(__dirname, 'src/router'),
        '@abi': path.resolve(__dirname, 'src/abi'),
        '@types': path.resolve(__dirname, 'src/types'),
      },
    },
    server: {
      proxy: {
        '/api': {
          target: process.env.VITE_BASE_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    define: {
      'process.env': {
        VITE_BASE_URL: process.env.VITE_BASE_URL,
        VITE_BASE_PRICE: process.env.VITE_BASE_PRICE
      }
    },
    build: {
      target: 'esnext',
      minify: 'esbuild',
      cssCodeSplit: true,
      sourcemap: "hidden",
      commonjsOptions: {
        ignoreTryCatch: false,
      }
    },
    optimizeDeps: {
      exclude: ['@lottiefiles/react-lottie-player']
    },
  });
};
