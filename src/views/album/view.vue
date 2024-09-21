<template>

  <div id="tmpContainer" class="tmpContainer">
    <div class="magazine-viewport" @dblclick.stop="handleZoom">
      <div class="container">
        <div class="magazine" ref="magazine">
          <!-- <div class="hard"> Turn.js </div>
          <div class="hard"></div> -->
          <div v-for="(item, index) in imgs">
            <div class="gradient"></div>
            <img :src="item" style="width: 100%; height: 100%;" />
          </div>
          <!-- <div class="hard"></div>
          <div class="hard"></div> -->
        </div>
      </div>
    </div>

    <!--- 顶部工具栏-->
    <div class="fbTopBar" id="fbTopBar" style="background-color: rgba(249, 249, 249, 0.2);">
      <div id="logoBar" class="logoBar" style="display: block; left: 0px; width: 193.548px;"><img
          style="position: absolute; left: 0px; top: 3px; height: 40px;" src="@/assets/logo.png"></div>
      <!-- <div class="topRightBar" id="topRightBar">
        <div class="searchBar" style="background-color: rgb(255, 255, 255); display: block; right: 10px;">
          <div class="preSearch" id="preSearchContent" style="background-color: rgb(255, 255, 255);"><label><input
                type="text" size="30" placeholder="Search" value=""
                style="background-color: rgb(255, 255, 255); color: rgb(204, 204, 204);"></label></div>
          <div class="button right" style="opacity: 1;"><img width="auto" height="auto" alt="search"
              src="@/assets/images/album/search.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Search</span></div>
        </div>
      </div> -->
    </div>
    <!--- 底部工具栏-->
    <div v-if="albumData?.showBottomTool" id="fbToolBar" class="fbToolBar"
      style="background-color: rgba(249, 249, 249, 0.2);">
      <div class="buttonBar left">
        <Tooltip :title="zoomInStatus ? '缩小' : '放大'" placement="top">
          <div class="button left" v-if="albumData.showZoom" @click="handleZoom">
            <img v-if="zoomInStatus" width="auto" height="auto" alt="ZoomOut" src="@/assets/images/album/reduce.png">
            <img v-else width="auto" height="auto" alt="ZoomIn" src="@/assets/images/album/amplify.png">
            <span
              style="font-size: 12px; color: rgb(255, 255, 255);">放大/缩小</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <!-- <Tooltip title="查看缩略图" placement="top">
          <div class="button left" v-if="albumData.showThumbnail"><img width="auto" height="auto" alt="thumbnails"
              src="@/assets/images/album/list.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">缩略图</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip> -->
        <Tooltip title="自动翻页" placement="top">
          <div class="button left" v-if="albumData.showAutoPlay" @click="handleAutoPageTurning">
            <img v-if="!autoPageIntervalTimer" width="auto" height="auto" alt="autoPlay"
              src="@/assets/images/album/play.png">
            <img v-else="autoPageIntervalTimer" width="auto" height="auto" alt="autoPlay"
              src="@/assets/images/album/stop.png">

            <span style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">自动翻页</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <Tooltip :title="musicIsPlay ? '暂停音乐' : '播放音乐'" placement="top">
          <div class="button left" @click="handlePlayMusic" v-if="albumData?.showMusic">
            <img v-if="musicIsPlay" width="auto" height="auto" alt="soundOn" src="@/assets/images/album/stop-audio.png">
            <img v-else width="auto" height="auto" alt="soundOn" src="@/assets/images/album/play-audio.png">
            <span style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">播放音乐/暂停音乐</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <Tooltip :title="flipSoundEffects ? '关闭' : '开启'" placement="top">
          <div class="button left" v-if="albumData.showSound" @click="handleSoundEffectSwitch">
            <img v-if="flipSoundEffects" width="auto" height="auto" alt="soundOn" src="@/assets/images/album/quiet.png">
            <img v-else width="auto" height="auto" alt="soundOn" src="@/assets/images/album/sound.png">
            <span style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">开启翻书声音/关闭翻书声音</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
      </div>
      <div class="pageBar" style="width: 265px;">
        <div class="pageNumber" style="height: 27px; left: 920.5px; top: 10px; width: 82px; display: block;">
          <label>
            <input type="text" :value="currPage + '/' + totalPage" readonly size="20"
              style="color: rgb(51, 51, 51); text-align: center;">
          </label>
        </div>
        <Tooltip title="首页" placement="top">
          <div class="button" style="left: 827.5px;" @click="handleFirstPage"><img width="auto" height="auto"
              alt="First" src="@/assets/images/album/first.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">首页</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <Tooltip title="上一页" placement="top">
          <div class="button" style="left: 872.5px;" @click="handlePreviousPage"><img width="auto" height="auto"
              alt="prev" src="@/assets/images/album/previous.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">上一页</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <Tooltip title="下一页" placement="top">
          <div class="button" style="left: 1007.5px;" @click="handleNextPage"><img width="auto" height="auto" alt="next"
              src="@/assets/images/album/next.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">下一页</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <Tooltip title="尾页" placement="top">
          <div class="button" style="left: 1052.5px;" @click="handleLastPage"><img width="auto" height="auto" alt="Last"
              src="@/assets/images/album/last.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">尾页</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
      </div>
      <div class="buttonBar right">
        <Tooltip title="全屏" placement="top">
          <div class="button right" v-if="albumData.showFull" @click="toggleFullScreen"><img width="auto" height="auto"
              alt="fullscreen" src="@/assets/images/album/full.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">全屏</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <!-- <Tooltip title="下载" placement="top">
          <div class="button right" v-if="albumData.showDown"><img width="auto" height="auto" alt="download"
              src="@/assets/images/album/download.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">下载</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip> -->
        <Tooltip title="分享" placement="top">
          <div class="button right" v-if="albumData.showShare" @click="handleShareClick">
            <img width="auto" height="auto" alt="sharethis"
              src="@/assets/images/album/share.png"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">分享</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
        <Tooltip title="点赞" placement="top">
          <div class="button right" v-if="albumData.showLike" @click="handleLikeClick">
            <img v-if="likeStatus" width="auto" height="auto" alt="sharethis" src="@/assets/images/album/like.png">
            <img v-else width="auto" height="auto" alt="sharethis" src="@/assets/images/album/like-2.png">
            <span style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">分享</span>
            <div class="bottomBorder">
            </div>
          </div>
        </Tooltip>
      </div>
    </div>
    <div class="extendedBar"
      style="background-color: rgba(249, 249, 249, 0.2); display: none; width: 160px; height: 0px;"></div>

    <!--背景模块-->
    <!-- <div id="bacgradient" style="width: 100%; height: 100%; position: absolute; z-index: -1; opacity: 1;">
      <div style="width: 100%; height: 100%; position: absolute; z-index: 0; background: rgb(31, 34, 50);"></div>
      <div
        style="width: 100%; height: 100%; position: absolute; z-index: 1; background-image: url(&quot;../files/mobile-ext/backGroundImgURL.png?1725606043&amp;x-oss-process=image/resize,h_800/format,webp&quot;); background-position: center center; background-repeat: no-repeat; background-size: 100% 100%;">
      </div>
    </div> -->

    <!--左边箭头-->
    <div class="flip_button_left arrow" @click="handlePreviousPage" :class="currPage <= 1 ? 'hidden' : ''"
      v-if="!mobileHidden" style="left: 0px; top: 379.5px;"><img width="auto" height="auto" alt="leftBotton"
        src="@/assets/images/album/left-arrow.png">
    </div>
    <!--右边箭头-->
    <div class="flip_button_right arrow" :class="currPage == totalPage ? 'hidden' : ''" @click="handleNextPage"
      v-if="!mobileHidden" style="right: 0px; top: 379.5px;"><img width="auto" height="auto" alt="rightBotton"
        src="@/assets/images/album/right-arrow.png" style="opacity: 1;"></div>
    <!-- <div class="flip_button_first" style="left: 10px; bottom: 86px;"><img width="40px" height="40px" alt="firstButton"
        src="@/assets/images/common//slide_firstButton.png">
    </div>
    <div class="flip_button_last" style="right: 10px; bottom: 86px;"><img width="40px" height="40px" alt="lastButton"
        src="@/assets/images/common/slide_lastButton.png"></div> -->

    <!-- 分享 -->
    <ModalComponent
      :show="showModalComponent"
      :width="modalComponentPopup.width"
      :position="modalComponentPopup.position"
      :modalStyle="modalComponentStyle"
      :showButtons="false"
      @close="ModalComponentClose"
      :title="modalComponentPopup.title"
      :maskClosable="false"
    >
      <Share :shareLink="window.location.href"></Share>
    </ModalComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, nextTick, onUnmounted } from 'vue';
import { Tooltip } from 'ant-design-vue';
import { useMessage } from '@/hooks/web/useMessage'
import { albumViewApi, albumLikeApi } from '@/api/album/ElectronicAlbumApi';
import { toggleFullScreen } from '@/utils/utils';
import { isChrome, isMobile } from '@/utils/is';
import $ from 'jquery';
import '@/utils/turn/turn.js';
import '@/utils/turn/zoom.min.js';
import { resizeViewport, largeMagazineWidth, keydown } from './ts/magazine.js';
import pageFlipMp3 from '@/assets/audio/page-flip.mp3';
import ModalComponent from '@/components/Modal/index.vue';
import Share from '@/components/Share/index.vue';

const { createMessage } = useMessage();

const recordId = ref('');
const albumData = ref(null);
const likeCount = ref(0);
const likeStatus = ref(true);
const imgs = ref([]);
const magazine = ref(null);
const flipbook = ref(null);
const currPage = ref(1);
const totalPage = ref(0);
const autoPageIntervalTimer = ref(null);
const flipSoundEffects = ref(false);
const mobileHidden = ref(false);
const zoomInStatus = ref(false);
//背景音频实例
let innerAudioContext: HTMLAudioElement | null = null;
const musicIsPlay = ref(false);

const showModalComponent = ref(false)
const modalComponentPopup = reactive({
  position: 'center',
  width: '40%',
  height: '500px',
  title: '分享',
  content: null,
  modalType: null,
})
const modalComponentStyle = ref({
  borderBottomRightRadius: '5px',
  borderBottomLeftRadius: '5px'
})

onMounted(async () => {
  const route = useRoute();
  recordId.value = route.params.recordId;
  await initData()
  mobileHidden.value = isMobile();

  document.title = '星光云电子画册';

  //屏幕方向发生改变
  window.addEventListener('orientationchange', function () {
    resizeViewport();
    mobileHidden.value = isMobile();
  });
  window.addEventListener('resize', function () {
    resizeViewport();
    mobileHidden.value = isMobile();

    if (isMobile()) {
      modalComponentPopup.position = 'bottom'
      modalComponentPopup.width = '100%'
      modalComponentStyle.value.borderBottomLeftRadius = '0px';
      modalComponentStyle.value.borderBottomRightRadius = '0px';
    } else {
      modalComponentPopup.position = 'center'
      modalComponentPopup.width = '40%'
      modalComponentStyle.value.borderBottomLeftRadius = '5px';
      modalComponentStyle.value.borderBottomRightRadius = '5px';
    }
  });
  keydown();
})

//组件销毁
onUnmounted(() => {
  if (autoPageIntervalTimer.value) {
    clearInterval(autoPageIntervalTimer.value);
    autoPageIntervalTimer.value = null;
  }
});

//初始化数据
async function initData() {
  albumData.value = await albumViewApi(recordId.value)
  likeCount.value = albumData.value?.likeCount;

  if (albumData?.value.showTitle) {
    //设置网页标题
    document.title = albumData?.value.showTitle ? albumData?.value.title : '星光云电子画册';
  }
  if (albumData.value.coverImage) {
    imgs.value[0] = albumData.value.coverImage
  }
  albumData.value.imgs.forEach((url: any) => {
    imgs.value.push(url);
  });
  totalPage.value = imgs.value.length;

  nextTick(() => {
    loadTurn()
  })
  handleInitMusic();

}

//加载电子画册
function loadTurn() {

  $('#tmpContainer').fadeIn(1000);
  flipbook.value = $(magazine.value);
  if (flipbook.value.width() == 0 || flipbook.value.height() == 0) {
    setTimeout(loadTurn, 10);
    return;
  }
  flipbook.value.turn({
    width: 1200,
    height: 781,
    // display: mobileHidden.value ? "single" : 'double',
    duration: 1000,   //翻页速度，值越小越快
    // Hardware acceleration
    acceleration: true,
    // Enables gradients
    gradients: true,
    // Auto center this flipbook
    autoCenter: true,
    // Elevation from the edge of the flipbook when turning a page
    elevation: 50,
    // The number of pages
    pages: imgs.value.length,
    // Events
    when: {
      turning: function (event, page, view) {
        console.log('前', page)
        currPage.value = page;
        playSoundEffects();
      },

      turned: function (event, page, view) {
        //翻页后触发
        $(this).turn('center');
        if (page == 1) {
          $(this).turn('peel', 'br');
        }
        console.log('后', page)
      },
      missing: function (event, pages) {
        console.log(555)
      },
      zooming: function (event, newZoomValue, currentZoomValue) {
        console.log('缩放了')
      }

    }
  });


  // Zoom.js
  $('.magazine-viewport').zoom({
    flipbook: $('.magazine'),
    max: function () {
      return largeMagazineWidth() / $('.magazine').width();
    },
    when: {
      swipeLeft: function () {
        $(this).zoom('flipbook').turn('next');
      },
      swipeRight: function () {
        $(this).zoom('flipbook').turn('previous');
      },
      resize: function (event, scale, page, pageElement) {
        
      },
      zoomIn: function () {
        $('.magazine').removeClass('animated').addClass('zoom-in');
      },

      zoomOut: function () {
        setTimeout(function () {
          $('.magazine').addClass('animated').removeClass('zoom-in');
          resizeViewport();
        }, 0);
      }
    }
  });

  resizeViewport();
  $('.magazine').addClass('animated');

}

//放大缩小
function handleZoom() {
  if (zoomInStatus.value) {
    $('.magazine-viewport').zoom('zoomOut');
  } else {
    $('.magazine-viewport').zoom('zoomIn');
  }

  zoomInStatus.value = zoomInStatus.value ? false : true;
}

//自动翻页
function handleAutoPageTurning() {
  if (autoPageIntervalTimer.value) {
    clearInterval(autoPageIntervalTimer.value);
    autoPageIntervalTimer.value = null;
    return;
  }
  //第一页开始
  if (currPage.value === totalPage.value) {
    currPage.value = 1;
  }
  // 定义一个定时器
  autoPageIntervalTimer.value = setInterval(() => {
    const page = currPage.value + 1;
    if (page > totalPage.value) {
      clearInterval(autoPageIntervalTimer.value);
      autoPageIntervalTimer.value = null;
      return;
    }
    currPage.value = currPage.value + 1;
    flipbook.value.turn("page", page);
  }, 2000);
}

//播放背景音乐
function handlePlayMusic() {
  if (musicIsPlay.value) {
    innerAudioContext.pause()
  } else {
    innerAudioContext.play()
  }
}

//初始化背景音乐，如设置自动播放，就自动播放一次
function handleInitMusic() {

  const albumDataObj = albumData.value;

  if (albumDataObj && albumDataObj.bgMusic) {

    innerAudioContext = new Audio(albumDataObj.bgMusic);
    innerAudioContext.autoplay = albumDataObj.musicAutoplay;
    innerAudioContext.loop = albumDataObj.loopPlay;

    if (innerAudioContext && innerAudioContext.paused && albumDataObj.musicAutoplay) {
      innerAudioContext.play();
    }

    // 开始播放事件监听
    innerAudioContext.addEventListener('play', () => {
      musicIsPlay.value = true
    });

    // 暂停事件监听
    innerAudioContext.addEventListener('pause', () => {
      musicIsPlay.value = false
    });

    // 播放错误事件监听
    innerAudioContext.addEventListener('error', () => {
      musicIsPlay.value = false
    });

    // 停止播放事件监听
    innerAudioContext.addEventListener('ended', () => {
      musicIsPlay.value = false
    });
  }
}

//翻书音效开关
function handleSoundEffectSwitch() {
  flipSoundEffects.value = flipSoundEffects.value ? false : true;
}

//播放音效
function playSoundEffects() {
  if (!flipSoundEffects.value) {
    return;
  }
  let flipAudioContext = new Audio(pageFlipMp3);
  flipAudioContext.autoplay = false;
  flipAudioContext.loop = false;
  flipAudioContext.play()

  // 开始播放事件监听
  flipAudioContext.addEventListener('play', () => {
    console.log('开始播放')
  });

  // 暂停事件监听
  flipAudioContext.addEventListener('pause', () => {
  });

  // 播放错误事件监听
  flipAudioContext.addEventListener('error', () => {
  });

  // 停止播放事件监听
  flipAudioContext.addEventListener('ended', () => {
    console.log('停止播放')
  });
}

//首页
function handleFirstPage() {
  flipbook.value.turn("page", 1);
}

//下一页
function handleLastPage() {
  flipbook.value.turn("page", totalPage.value);
}

//上一页
function handlePreviousPage() {
  flipbook.value.turn('previous');
}

//尾页
function handleNextPage() {
  flipbook.value.turn('next');
}

//点赞
async function handleLikeClick() {
  if (!likeStatus.value) {
    return;
  }
  const result = await albumLikeApi(recordId.value)
  if (result.code === 200) {
    createMessage.success('点赞成功')
    likeCount.value = likeCount.value + 1
    likeStatus.value = false;
  } else {
    createMessage.error('点赞失败')
  }
}

function handleShareClick() {
  showModalComponent.value = true;
}

function ModalComponentClose() {
  showModalComponent.value = false;
}


</script>

<style scoped lang="scss">
@import './css/magazine.scss';
@import './css/style.scss';
</style>