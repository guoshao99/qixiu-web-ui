<!--
 * @Descripttion: 
 * @Author: guoshao
 * @link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @Date: 2024-08-28 17:18:53
 * @LastEditTime: 2024-08-28 10:50:32
 * @LastEditors: guoshao
 * @contact info(联系微信|电话): 18175760278
-->
<template>
  <div class="video-container" v-if="show">
    <div class="modal-container szt">
      <div class="xgy-backdrop"></div>
      <div class="close-t szt" @click="closeVideo"><img src="../../assets/images/common/close.png">
      </div>
      <div class="btnBox-video xgy-videozz"></div>
      <div class="video-title xgy-videoqrg">
        <div class="xgy-video-title">{{ title }}</div>
      </div>
      <video class="xgy-videotag" :autoplay="autoplay" poster="" controls="" preload="auto" :src="src"
        muted  
        x5-video-player-fullscreen="true"
        webkit-playsinline="true"
        x-webkit-airplay="true"
        playsinline="true"
        x5-playsinline=""
        controlslist="nodownload noremoteplayback"></video>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const emit = defineEmits(['close']);

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  autoplay: {
    type: Boolean,
    default: false,
  },
  src: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '视频展示',
  },
});

const showVideo = ref(props.show);

watch(
  () => props.show,
  (n) => {
    showVideo.value = n;
  }
);

const closeVideo = () => {
  showVideo.value = false;
  emit('close');
};

</script>

<style lang="less" scoped>

.video-container{
  z-index: 4400;
  position: fixed;
}

.modal-container {
  bottom: 0;
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 4400
}

.szt {
  display: flex;
  flex-flow: row;
  -webkit-box-pack: center;
  justify-content: center;
  -webkit-box-align: center;
  align-items: center;
}

.xgy-backdrop {
  background-color: rgba(0, 0, 0, 0.3);
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0
}

.close-t {
  background: rgba(0, 0, 0, .5);
  border-radius: 5px;
  cursor: pointer;
  height: 30px;
  position: absolute;
  right: 15px;
  top: 15px;
  width: 36px;
  z-index: 4001
}

.xgy-video-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.close-t img {
  height: 16px;
  width: 16px
}

.btnBox-video {
  left: 15px;
  position: absolute;
  top: 15px;
  z-index: 4000
}

.xgy-videozz {
  display: flex;
  flex-flow: row;
}

.video-title {
  color: #fff;
  left: 50%;
  max-width: 80%;
  position: absolute;
  text-shadow: 0 1px 4px rgba(0, 0, 0, .7);
  top: 20px;
  transform: translateX(-50%);
  z-index: 4000
}

.xgy-videoqrg {
  display: flex;
  flex-flow: row;
  -webkit-box-align: center;
  align-items: center;
}

.xgy-videotag {
  display: block;
  left: 50%;
  max-height: 600px;
  max-width: 1000px;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%)
}

@media (max-width:750px) {
  .xgy-videotag {
    max-height: 400px;
    max-width: 300px;
  }
}

@media (max-width: 1024px) {
  .close-t {
    right: 10px;
    top: 10px
  }

  .video-title {
    left: 15px;
    top: 15px;
    transform: none
  }
}

@media (max-width: 1024px) {
  .xgy-videotag {
    max-height: 70vh;
    max-width: 100vw
  }
}
</style>
