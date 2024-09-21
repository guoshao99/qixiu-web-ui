<template>
  <div class="share-content">
    <div class="share-content-1">
      <div v-show="isMobileDevice">
        <div class="qr-mobile-content">
          <img class="qrImg-mobile" :src="shareQRCodeImage" />
        </div>
        <p class="q-mobile-mark">长按保存二维码</p>
        <div class="share-click">
          <div class="share-btn" @click.stop="handleCopyShareLink('LINK')">复制地址 </div>
        </div>
      </div>
      <!---pc分享-->
      <div v-show="!isMobileDevice" class="share_pc_copy_content">
        <div class="share_pc_copy_content_C">
          <div class="qr_content"><span>加载中</span><img class="qrImg" :src="shareQRCodeImage" /></div>
          <div class="share_pc_copy_code">
            <div class="copy_code">
              <p class="">作品地址<span @click.stop="handleCopyShareLink('LINK')">复制地址</span></p>
              <div class="copy_code_btn_input">
                <input class="input_txt" :value="shareLink" readonly />
              </div>
            </div>
            <div class="copy_code" style="padding-top: 30px">
              <p class="">嵌入网站代码<span @click.stop="handleCopyShareLink('CODE')">复制地址</span></p>
              <div class="copy_code_btn_input">
                <input class="input_txt" :value="panoIframeLink" readonly />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { isMobile } from '@/utils/is';
import { copyText } from '@/utils/copyTextToClipboard'
import QRCode from 'qrcode'
import localYDLogoUrl from '@/assets/logo-r.png'

const emit = defineEmits(['close', 'cancel', 'confirm']);

const props = defineProps({
  shareLink: {
    type: String,
    default: '',
  },
});

const isMobileDevice = ref(false);

const panoIframeLink = ref('<iframe src="' + props.shareLink + '" frameborder=0 allowfullscreen height="100%" width="100%"></iframe>');

const shareQRCodeImage = ref('');

onMounted(() => {
  window.addEventListener('resize', function () {
    isMobileDevice.value = isMobile();
  });
})


generateQRCode();

async function generateQRCode() {
  const qrCodeCanvas = document.createElement('canvas')
  qrCodeCanvas.width = 240
  qrCodeCanvas.height = 240
  // 生成二维码到新的canvas元素
  await QRCode.toCanvas(qrCodeCanvas, props.shareLink)
  // 在二维码中间添加logo
  const ctx = qrCodeCanvas.getContext('2d')
  const logo = new Image()
  // "anonymous" 解决跨域问题
  logo.crossOrigin = 'anonymous'
  //logo.src = 'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/6667cb4f1c671670969db80b.jpg?x-image-process=style/style-200'
  logo.src = localYDLogoUrl;
  logo.onload = await function () {
    const logoSize = qrCodeCanvas.width * 0.26
    const logoX = (qrCodeCanvas.width - logoSize) / 2
    const logoY = (qrCodeCanvas.height - logoSize) / 2
    // 绘制二维码
    ctx.drawImage(logo, logoX, logoY, logoSize, logoSize)
    // 将生成的二维码插入到页面中
    shareQRCodeImage.value = qrCodeCanvas.toDataURL()
  }
}

//复制链接
async function handleCopyShareLink(type: string) {
  let copyData = props.shareLink;
  if (type == 'CODE') {
    copyData = panoIframeLink.value;
  }
  
  copyText(copyData);
}

</script>

<style lang="less" scoped>

.share-content {
  display: block;
  margin-top: 10px;
  text-align: center;
}

.share-content-1 {
  margin-top: 50px;
}

.share-mobile-qrcode {
  margin-bottom: 20px;
  width: 100%;
}

.share-mobile-choose {
  border-radius: 5px;
  font-size: 0;
  height: 30px;
  margin: 0 auto;
  overflow: hidden;
  text-align: center;
}

.choose-mobile-item {
  background-color: #efefef;
  color: #909090;
  cursor: pointer;
  display: inline-block;
  font-size: 13px;
  height: 30px;
  line-height: 30px;
  text-align: center;
  width: 120px;
}

.radius-left-tb5 {
  border-bottom-left-radius: 5px;
  border-top-left-radius: 5px;
}

.radius-right-tb5 {
  border-bottom-right-radius: 5px;
  border-top-right-radius: 5px;
}


.choose-mobile-item-active {
  background-color: #606060;
  color: #fff;
}

.qr-mobile-content {
  background-color: #efefef;
  height: 240px;
  margin: 0 auto;
  overflow: hidden;
  position: relative;
  width: 50%;
  width: 240px;
}

.q-mobile-mark {
  padding-bottom: 20px;
  color: #000;
  font-size: 12px;
  padding-bottom: 20px;
  padding-top: 6px;
  text-align: center;
}

.qrImg-mobile {
  left: 0;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 4;
}

.share-click {
  font-size: 0;
  padding-bottom: 30px;
  position: relative;
  text-align: center;
  width: 100%;
}

.share-btn {
  background: #606060;
  border-radius: 3px;
  color: #fff;
  display: inline-block;
  font-size: 12px;
  padding: 4px 10px;
  transition: all .3s;
  -ms-transition: all .3s;
  -moz-transition: all .3s;
  -webkit-transition: all .3s;
  -o-transition: all .3s;
}


.share_pc_copy_content {
  box-sizing: border-box;
  width: 100%;
  padding: 45px;

}

.share_pc_copy_content_C {
  box-sizing: border-box;
  padding-left: 182px;
  position: relative;
  width: 100%
}

.qr_content {
  background-color: #efefef;
  color: #909090;
  font-size: 14px;
  line-height: 150px;
  text-align: center
}

.qr_content,
.qrImg {
  height: 150px;
  left: 0;
  position: absolute;
  top: 0;
  width: 150px
}

.qrImg {
  display: block;
  z-index: 4
}

.share_pc_copy_code {
  width: 100%
}

.share_pc_copy_code .copy_code p {
  text-align: left;
  color: #3d3d3d;
  font-size: 14px;
  position: relative
}

.share_pc_copy_code .copy_code p span {
  color: #286efa;
  cursor: pointer;
  font-size: 14px;
  position: absolute;
  right: 0;
  top: 0;
  transition: all .3s;
  -ms-transition: all .3s;
  -moz-transition: all .3s;
  -webkit-transition: all .3s;
  -o-transition: all .3s
}

.share_pc_copy_code .copy_code .copy_code_p_succee span {
  color: #61b500
}

.copy_code_btn_input {
  width: 100%
}

.input_txt {
  background-color: #fff;
  border: 1px solid #efefef;
  color: #3d3d3d;
  display: block;
  font-size: 14px;
  height: 30px;
  line-height: 30px;
  padding: 0 10px;
  width: 100%
}

.input_txt:focus {
  border: none
}

.input_txt:-ms-input-placeholder {
  color: #3d3d3d;
  font-family: Microsoft YaHei;
  font-size: 14px;
  font-weight: 400
}

.input_txt::-webkit-input-placeholder {
  color: #3d3d3d;
  font-family: Microsoft YaHei;
  font-size: 14px;
  font-weight: 400
}

.input_txt:-moz-placeholder,
.input_txt::-moz-placeholder {
  color: #3d3d3d;
  font-family: Microsoft YaHei;
  font-size: 14px;
  font-weight: 400
}
</style>