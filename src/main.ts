import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { store } from './store';
import ant from 'ant-design-vue';

import CommonBottom from '@/components/Common/page/bottom.vue';
import CommonTop from '@/components/Common/page/top.vue';

// import 'ant-design-vue/dist/antd.dark.less';
// import '@/assets/styles/views/app.less';
// import '@/assets/styles/ant/base.less';
import '@/assets/styles/base/global.less';

import 'uno.css'
import $ from 'jquery';

window.$ = window.jQuery = $;
const app = createApp(App);
app.config.globalProperties.window = window;

app.component('CommonBottom',CommonBottom);
app.component('CommonTop',CommonTop);

app.use(router).use(store).use(ant).mount('#app');
