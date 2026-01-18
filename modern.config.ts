import { appTools, defineConfig } from '@modern-js/app-tools';
import tailwindcssPlugin from '@modern-js/plugin-tailwindcss';

// https://modernjs.dev/en/configure/app/usage
export default defineConfig({
  runtime: {
    router: true,
  },
  plugins: [
    appTools({
      bundler: 'rspack',
    }),
    tailwindcssPlugin(),
  ],
  tools: {
    devServer: {
      proxy: {
        '/go/api': {
          target: 'http://39.104.20.66:8000',
          changeOrigin: true,
          pathRewrite: { '^/go/api': '' }, // 去掉 /go/api 前缀
          // logLevel: 'debug',
        },
      },
    },
  },
});
