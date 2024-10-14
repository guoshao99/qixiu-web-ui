import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { store } from './store';
import ant from 'ant-design-vue';

import 'uno.css'
import '@/assets/styles/views/app.less';
import '@/assets/styles/base/global.less';
import 'ant-design-vue/dist/reset.css';

import CommonBottom from '@/components/Common/page/bottom.vue';
import CommonTop from '@/components/Common/page/top.vue';

import $ from 'jquery';

window.$ = window.jQuery = $;
const app = createApp(App);
app.config.globalProperties.window = window;

app.component('CommonBottom',CommonBottom);
app.component('CommonTop',CommonTop);

app.use(router).use(store).use(ant).mount('#app');
