/*
 * @Descripttion:
 * @Author: guoshao
@link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @Date: 2024-07-26 17:18:53
 * @LastEditTime: 2024-07-26 17:24:15
 * @LastEditors: guoshao
 * @contact info(联系微信|电话): 18175760278
 */
import { resolve } from 'path';
import { loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { createHtmlPlugin } from 'vite-plugin-html';
import Unocss from 'unocss/vite';
import AutoImport from 'unplugin-auto-import/vite'; //按需自动加载API插件
import Components from 'unplugin-vue-components/vite'; //按需自动加载组件
import type { UserConfig, ConfigEnv } from 'vite';

import { modifyVars } from './src/assets/styles/ant/lessModifyVars';
import vueJsx from '@vitejs/plugin-vue-jsx';

function pathResolve(dir: string) {
  return resolve(__dirname, '.', dir);
}

// https://vitejs.dev/config/
export default ({ mode }: ConfigEnv): UserConfig => {
  const root = process.cwd();
  const env = loadEnv(mode, root);
  const { VITE_APP_TITLE, VITE_OUT_DIR, VITE_PORT, VITE_PUBLIC_PATH, VITE_APP_URL } = env;

  return {
    base: VITE_PUBLIC_PATH,
    resolve: {
      alias: {
        '@': pathResolve('src'),
        // '/@views': pathResolve('src/views'),
        // '/@components': pathResolve('src/components'),
        // '/@types': pathResolve('src/types'),
      },
    },
    server: {
      open: true,
      port: Number(VITE_PORT),
      host: '0.0.0.0', // ← 新增内容 ←
      hmr: {
        overlay: true,
      },
      proxy: {
        '/app/api': {
          target: VITE_APP_URL,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
          // rewrite: (path) => path.replace(/^\/api\/v1/, ''),
        },
      },
    },

    build: {
      outDir: VITE_OUT_DIR,
      sourcemap: true,
      chunkSizeWarningLimit: 1000,
      minify: 'terser', //压缩方式
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
    optimizeDeps: {
      include: [
        'lodash',
        'ant-design-vue/es/locale/zh_CN',
        '@ant-design/icons-vue',
        'echarts',
        'papaparse',
        'jquery',
      ],
    },
    css: {
      preprocessorOptions: {
        less: {
          modifyVars: {
            hack: `true; @import (reference) "${resolve(
              'src/assets/styles/abstracts/index.less',
            )}";`,
            ...modifyVars,
          },
          javascriptEnabled: true,
        },
      },
    },
    plugins: [
      vue(),
      Unocss(),
      vueJsx(),
      AutoImport({
        dts: './src/auto-imports.d.ts',
        imports: ['vue', 'vue-router'],
      }),
      Components({
        directoryAsNamespace: true, //解决命名冲突
        dirs: ['src/components'],
        dts: './src/auto-components.d.ts',
      }),
      createHtmlPlugin({
        minify: mode === 'production',
        inject: {
          data: {
            title: VITE_APP_TITLE,
          },
        },
      }),
    ],
  };
};
