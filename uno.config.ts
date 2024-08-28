/*
 * @Descripttion:
 * @Author: guoshao
   @link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @LastEditTime: 2024-08-09 21:23:36
 * @LastEditors: guoshao
 * @contact info(联系微信|电话): 18175760278
 */
import { defineConfig, presetUno, presetAttributify, presetIcons } from 'unocss';

export default defineConfig({
  content: {
    pipeline: {
      exclude: [
        'node_modules',
        '.git',
        '.gitlab',
        '.husky',
        '.vscode',
        'dist_electron',
        'electron',
        'dist',
        'mock',
        'public',
        './stats.html',
      ],
    },
  },

  presets: [presetUno(), presetAttributify(), presetIcons()],
  // 自定义规则
  rules: [
    [/^m-(\d+)$/, ([, d]) => ({ margin: `${Number(d) * 10}px` })],
    [/^mt-(\d+)$/, ([, d]) => ({ 'margin-top': `${Number(d) * 10}px` })],
    [/^mt--(\d+)$/, ([, d]) => ({ 'margin-top': `-${Number(d) * 10}px` })],
    [/^mr-(\d+)$/, ([, d]) => ({ 'margin-right': `${Number(d) * 10}px` })],
    [/^mr--(\d+)$/, ([, d]) => ({ 'margin-right': `-${Number(d) * 10}px` })],
    [/^mb-(\d+)$/, ([, d]) => ({ 'margin-bottom': `${Number(d) * 10}px` })],
    [/^mb--(\d+)$/, ([, d]) => ({ 'margin-bottom': `-${Number(d) * 10}px` })],
    [/^ml-(\d+)$/, ([, d]) => ({ 'margin-left': `${Number(d) * 10}px` })],
    [/^ml--(\d+)$/, ([, d]) => ({ 'margin-left': `-${Number(d) * 10}px` })],
    [/^p-(\d+)$/, ([, d]) => ({ padding: `${Number(d) * 10}px` })],
    [/^pt-(\d+)$/, ([, d]) => ({ 'padding-top': `${Number(d) * 10}px` })],
    [/^pr-(\d+)$/, ([, d]) => ({ 'padding-right': `${Number(d) * 10}px` })],
    [/^pb-(\d+)$/, ([, d]) => ({ 'padding-bottom': `${Number(d) * 10}px` })],
    [/^pl-(\d+)$/, ([, d]) => ({ 'padding-left': `${Number(d) * 10}px` })],
    [/^w-px-(\d+)$/, ([, d]) => ({ width: `${Number(d)}px` })],
    [/^h-px-(\d+)$/, ([, d]) => ({ height: `${Number(d)}px` })],
    [/^w-percent-(\d+)$/, ([, d]) => ({ width: `${Number(d)}%` })],
    [/^h-percent-(\d+)$/, ([, d]) => ({ height: `${Number(d)}%` })],
    [/^w-vw-(\d+)$/, ([, d]) => ({ width: `${Number(d)}vw` })],
    [/^h-vh-(\d+)$/, ([, d]) => ({ height: `${Number(d)}vh` })],
    [/^min-w-px-(\d+)$/, ([, d]) => ({ 'min-width': `${Number(d)}px` })],
    [/^min-h-px-(\d+)$/, ([, d]) => ({ 'min-height': `${Number(d)}px` })],
    [/^font-size-(\d+)$/, ([, d]) => ({ 'font-size': `${Number(d)}px` })],
    [/^line-height-(\d+)$/, ([, d]) => ({ 'line-height': `${Number(d)}px` })],
    [/^top-(\d+)$/, ([, d]) => ({ top: `${Number(d)}px` })],
    [/^right-(\d+)$/, ([, d]) => ({ right: `${Number(d)}px` })],
    [/^bottom-(\d+)$/, ([, d]) => ({ bottom: `${Number(d)}px` })],
    [/^left-(\d+)$/, ([, d]) => ({ left: `${Number(d)}px` })],
    [/^gap-(\d+)$/, ([, d]) => ({ left: `${Number(d)}px` })],
  ],
  //自定义快捷键
  shortcuts: {
    'flex-end': 'flex justify-end',
    'flex-start': 'flex justify-start',
    'flex-around': 'flex justify-around',
    'flex-between': 'flex justify-between',
    'flex-center': 'flex items-center justify-center',
  },
});
