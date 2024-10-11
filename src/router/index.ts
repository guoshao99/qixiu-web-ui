import { RouteRecordRaw, createRouter, createWebHashHistory, createWebHistory } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/vr',
    redirect: '/index',
  },
  {
    path: '/index',
    component: () => import('@/views/index/index.vue'),
  },
  {
    path: '/preview',
    component: () => import('@/views/preview/preview.vue'),
  },
  {
    path: '/404',
    component: () => import('@/views/container/404.vue'),
    name: '404',
  },
  {
    path: '/pano/view/:recordId',
    component: () => import('@/views/pano/view.vue'),
    name: '星光云全景',
  },
  {
    path: '/pano/message',
    component: () => import('@/views/pano/message/index.vue'),
    name: '留言咨询',
  },
  {
    path: '/album/view/:recordId',
    component: () => import('@/views/album/view.vue'),
    name: '星光云电子画册',
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
];

const router = createRouter({
  // history: createWebHashHistory(),
  history: createWebHistory(import.meta.env.VITE_PUBLIC_PATH),
  routes,
});

export default router;
