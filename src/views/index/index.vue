<!--
 * @Descripttion: 
 * @Author: guoshao
@link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @Date: 2024-07-26 17:18:53
 * @LastEditTime: 2024-08-14 10:50:32
 * @LastEditors: guoshao
 * @contact info(联系微信|电话): 18175760278
-->
<template>

  <Header />

  <div class="banner">
    <div class="swiper mySwiper swiper-container">
      <div class="swiper-wrapper">
        <swiper
          :style="{
            '--swiper-navigation-color': '#333',
            '--swiper-pagination-color': '#333',
          }"
          :navigation="isNavigation" :pagination="true" :modules="modules" class="mySwiper">
          <swiper-slide v-for="(item, index) in homeBanner" @click="handleBanner(index)">
            <img :src="item.pic" :alt="item.name">
          </swiper-slide>
          <!-- <swiper-slide>
            <img src="https://img2.baidu.com/it/u=2859622770,128426944&fm=253&fmt=auto&app=138&f=JPEG?w=1313&h=500" alt="banner">
          </swiper-slide> -->
        </swiper>
      </div>
    </div>
  </div>

  <div class="index-list">
    <div class="w">
      <h3 class="title">精选案例</h3>
      <!-- <div class="list-box">
        <div class="l-item">
          <a href="index">
            <img src="https://tupian.qqw21.com/article/UploadPic/2018-6/2018615236781951.jpg" alt="">
            <h3>天空</h3>
            <p>
              天空如一块巨大的蓝宝石，镶嵌在无尽的宇宙之中。
              日月交替，星辰闪烁，云彩变幻，它以千变万化的姿态，诉说着宇宙的神秘与辽阔。
            </p>
          </a>
        </div>
        <div class="l-item">
          <a href="index">
            <img src="https://ss0.baidu.com/7Po3dSag_xI4khGko9WTAnF6hhy/baike/s=220/sign=69e23df4ca1b9d168ec79d63c3deb4eb/a686c9177f3e6709d619ead43fc79f3df8dc55fb.jpg" alt="">
            <h3>城市</h3>
            <p>
              繁华璀璨的大城市，灯火通明，高楼林立，似乎是每个人心中的梦想之地。
              在这里，人们可以感受到现代化、时尚、繁荣的氛围，享受着各种各样丰富多彩的文化和娱乐活动。
            </p>
          </a>
        </div>
        <div class="l-item">
          <a href="index">
            <img src="https://ss0.baidu.com/94o3dSag_xI4khGko9WTAnF6hhy/baike/s=220/sign=996226b2b551f819f5250448eab54a76/42166d224f4a20a4e6539c5e95529822730ed0de.jpg" alt="">
            <h3>河流</h3>
            <p>
              河流的流域就如同生命的舞台，无数生灵在它的润泽下竞相绽放。
              蜿蜒曲折的河道，就像生命的脉络，为大地注入活力与生机，展现出万物生长的奇妙画卷。
            </p>
          </a>
        </div>
        <div class="l-item">
          <a href="index">
            <img src="https://img2.baidu.com/it/u=49727023,1169363675&fm=253&fmt=auto&app=138&f=JPEG?w=220&h=149" alt="">
            <h3>建筑</h3>
            <p>
              这座建筑在设计上融入了多种地域文化元素，展现出一种别样的风格。
              错落有致的屋檐、窗格和栏杆，让人们仿佛置身于一座古老的文化长河中。
            </p>
          </a>
        </div>
      </div> -->
      <div class="list-box" v-for="(item, index) in rowsData" :key="index">
        <div 
          class="l-item" @click="handlePanoView(subItem.id)" 
          v-for="(subItem, subIndex) in item" :key="subIndex">
          <a>
            <img :src="subItem.coverImage" alt="">
            <h3> {{ subItem.title }}</h3>
            <div class="abstract">
              {{ subItem.workAbstract }}
            </div>
          </a>
        </div>
      </div>
    </div>
  </div>

  <div class="two">
    <div class="w">
      <h3 class="title">媒体查询</h3>
      <div class="two-list">
        <img src="https://gips3.baidu.com/it/u=1039279337,1441343044&fm=3028&app=3028&f=JPEG&fmt=auto&q=100&size=f1024_1024" alt="">
        <img src="https://gips3.baidu.com/it/u=1039279337,1441343044&fm=3028&app=3028&f=JPEG&fmt=auto&q=100&size=f1024_1024" alt="">
        <img src="https://gips3.baidu.com/it/u=1039279337,1441343044&fm=3028&app=3028&f=JPEG&fmt=auto&q=100&size=f1024_1024" alt="">
      </div>
    </div>
  </div>

  <Footer />
</template>


<script lang="ts" setup>
import { ref, h, onMounted } from 'vue';
import Footer from '@/components/Layout/Footer/index.vue';
import Header from '@/components/Layout/Header/index.vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { vrPanoSiftWorkApi } from '@/api/pano/VrPanoramaApi';
import { ScHomeBannerApi } from '@/api/sc/ScCarouselImgApi';
import { JumpType } from '@/enums/ScEnum';
import { useRouter } from 'vue-router';
import { isMobile } from '@/utils/is'

const router = useRouter();

const modules = ref([Navigation, Pagination]);
const isNavigation = ref(true);
const homeBanner = ref();
const rowsData = ref();
const panoDatas = ref();


onMounted(() => {
  init();
  if (isMobile()) {
    isNavigation.value = false;
  }
  window.onresize = () => {
    console.log(isMobile())
  }
});

//初始化数据
async function init() {
  homeBanner.value = await ScHomeBannerApi();
  panoDatas.value = await vrPanoSiftWorkApi();
  rowsData.value = getRows();
}

//设置每行4条数据
function getRows() {
  const rows = [];
  for (let i = 0; i < panoDatas.value.length; i += 4) {
    rows.push(panoDatas.value.slice(i, i + 4));
  }
  return rows;
}

function handleBanner(index: number) {
  const banner = homeBanner.value[index];
  if(banner.jumpType === JumpType.IN_STATION && banner.jumpLink) {
    // router.push({ path: banner.jumpLink})
    const { href } = router.resolve({
      path: banner.jumpLink,
    });
    window.open(href, '_blank');
  } else if(banner.jumpType === JumpType.OUT_STATION && banner.jumpLink) {
    window.open(banner.jumpLink, '_blank');
  }
}

function handlePanoView(id: string | number) {
  const { href } = router.resolve({
    name: 'panoView',
    params: { recordId: id }
  });
  window.open(href, '_blank');
}
</script>


<style lang="less" scoped>
/* 首页 */


/* 轮播图样式 */
.banner {
  height: 420px;
}

.swiper {
  width: 100%;
  height: 100%;
}

.swiper-slide {
  text-align: center;
  font-size: 18px;
  // background: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
}

.swiper-slide img {
  display: block;
  width: 100% !important;
  height: 100%;
  object-fit: cover;
}


/* 首页列表 */
.index-list {
  padding: 10px;
}

.index-list .list-box {
  margin-bottom: 10px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

.l-item {
  width: 24%;
  background-color: #fff;
  text-align: center;
  box-shadow: 1px 2px 20px #eeeeee;
  margin-left: 1%;
}

.l-item:hover {
  cursor: pointer;
}

.l-item img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.l-item h3 {
  font-size: 16px;
  color: #333;
  font-weight: 700;
  margin: 10px 0;
}

.l-item .abstract {
  height: 95px;
  font-size: 15px;
  color: #333;
  line-height: 30px;
  padding: 0 15px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  text-overflow: ellipsis;
  word-wrap: break-word;
  word-break: break-all;
}


.title {
  font-size: 20px;
  color: #333;
  text-align: center;
  margin: 20px auto;
  width: 150px;
  line-height: 42px;
  border: 1px solid rgb(125, 125, 125);
}


.two-list {
  padding: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.two-list img {
  // width: 49%;
  width: 32%;
  height: 220px;
  background-color: #666;
  cursor: pointer;
}

.pp-img {
  width: 100%;
  height: 300px;
}

.pp-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pp-list .w {
  margin: 20px auto;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  flex-wrap: wrap;
}

.pp-list .l-item {
  margin-bottom: 10px;
}

.pp-list .l-item img {
  height: 240px;
}

.pp-list .l-item h3 {
  line-height: 40px;
}


/* 媒体查询 */
@media screen and (max-width:1000px) {
  .w {
    max-width: 100%;
  }

  .banner {
    height: 200px;
  }

  .title {
    font-size: 16px;
    color: #333;
    text-align: center;
    margin: 20px auto;
    width: 100px;
    line-height: 30px;
    border: 1px solid rgb(143, 143, 143);
  }

  .index-list .list-box {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
  }

  .l-item {
    width: 48.5%;
    background-color: #fff;
    text-align: center;
    box-shadow: 1px 2px 20px #eeeeee;
    margin-left: 0;
    margin-bottom: 10px;
    box-sizing: border-box;
  }

  .two-list img {
    // width: 100%;
    // height: 200px;
    height: 150px;
    background-color: #666;
    margin-bottom: 10px;
  }

  .two-list {
    flex-wrap: wrap;
  }

  .l-item p {
    font-size: 15px;
    color: #333;
    line-height: 24px;
    padding: 0 10px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    text-overflow: ellipsis;
  }
}
</style>
