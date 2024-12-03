# vite5+vue3+ts+pinia+vue-router+axios

## 星光云全景系统源码

<h1 align="center">
  系统简介CSDN：https://blog.csdn.net/qq_34523482/article/details/140058675
  系统体验地址：https://vr.ailemon.cc/manager
  账号：18175760278
  密码：12345678
  获取源码联系微信：2549789059
</h1>


# 介绍

## 引用 unocss 量子化提高 css 渲染速度

## 按需自动加载 API 插件 unplugin-auto-import/vite

## 按需自动加载组件 unplugin-vue-components/vite

## 文件导出 word、excel、pdf 导出插件：

    import { Buffer } from 'buffer';
    import xlsx from 'node-xlsx';

    import docxtemplater from 'docxtemplater';
    import PizZip from 'pizzip';
    import JSZipUtils from 'jszip-utils';
    import { saveAs } from 'file-saver';

    import html2canvas from 'html2canvas';
    import JsPDF from 'jspdf';

## 文件预览 word、excel、pdf 预览插件：

    word、excel、pdf 预览插件： https://www.npmjs.com/package/@vue-office/excel
    yarn add @vue-office/docx @vue-office/excel vue-demi@0.14.6 @vue-office/pdf

## requirement

- node > 18+
- yarn/npm/pnpm
  推荐使用 pnpm 高效利用磁盘空间、避免幻影依赖问题、提升安装速度等自行百度

## install

`yarn`/`npm install `/`pnpm install`

## develop

`yarn dev`/`npm run dev`/`pnpm run dev`

config file -> .env.development

![alt text](image.png)

## package

`yarn build`

config file -> .env.production

`dist`文件夹即打包后前端代码包
