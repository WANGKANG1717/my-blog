import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 跨域配置
  server: {
    proxy: {
      '/api': {
        target: 'http://202.117.21.110:37012',
        changeOrigin: true,
        rewrite: (path) => path.replace(new RegExp('^/api'), ''),
        bypass(req, res, options) {
          const proxyURL = options.target + options.rewrite(req.url);
          console.log('proxyURL', proxyURL);
          res.setHeader('x-req-proxyURL', proxyURL); // 设置响应头可以看到
        },
      },
    },
  },
});
