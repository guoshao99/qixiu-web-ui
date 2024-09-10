<template>

  <div id="tmpContainer" class="tmpContainer">
    <div id="bookContainer" ref="bookContainer" class="bookContainer">
      <div class="page page-cover page-cover-top" data-density="hard">
        <div class="page-content">
            <h2>书标题</h2>
        </div>
      </div>
        <!-- <div class="page">
            <div class="page-content">
                <h2 class="page-header">Page header 1</h2>
                <div class="page-image" style="background-image: url(images/html/1.jpg)"></div>
                <div class="page-text">Lorem ipsum dolor sit amet</div>
                <div class="page-footer">2</div>
            </div>
        </div> -->
      <div class="page" v-for="(item, index) in imgs">
          <div class="page-content">
              <h2 class="page-header">第 {{ index + 1 }} 页</h2>
              <div class="page-image" :style="'background-image: url(' + item + ')'"></div>
              <div class="page-footer">{{ index + 1 }}</div>
          </div>
      </div>
      <div class="page page-cover page-cover-bottom" data-density="hard">
          <div class="page-content">
              <h2>结束</h2>
          </div>
      </div>
    </div>

    <!--- 顶部工具栏-->
    <div class="fbTopBar" id="fbTopBar" style="background-color: rgba(249, 249, 249, 0.2);">
      <div id="logoBar" class="logoBar" style="display: block; left: 0px; width: 193.548px;"><img
          style="position: absolute; left: 0px; top: 3px; height: 40px;" src="@/assets/logo.png"></div>
      <div class="topRightBar" id="topRightBar">
        <div class="searchBar" style="background-color: rgb(255, 255, 255); display: block; right: 10px;">
          <div class="preSearch" id="preSearchContent" style="background-color: rgb(255, 255, 255);"><label><input
                type="text" size="30" placeholder="Search" value=""
                style="background-color: rgb(255, 255, 255); color: rgb(204, 204, 204);"></label></div>
          <div class="button right" title="" style="cursor: pointer; opacity: 1;"><img style="pointer-events:none;"
              width="auto" height="auto" alt="search"
              src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAATFJREFUSEvVlL0uRFEUhb+VEC9AMcGTMF5BMRQoRKEZCo2nkElI0ChEMwoq3sDPmwgS3kCxzE4uGTP3uCeZuRKnOsk999vrrLP2FjUt1cTl78G2F4EdoAnM9PZvwH1vfyLpoeqmQ4ptTwBHQLsA3QLPQANYBqLgKbAn6SNVoAx8BqwDm5KuB3+0vQJcAF1J21lg2wtAXHO1DPoFKeBXoV7SYxn8h2LbXWBeUvj667Idfj9JWssBvwIdSQcZ4P3C59kcsIENSaG8SnG8w7mkqRxwbYovgbk6PI6MxqNUpaIFRBSbqWYpy/ExsJWR4/B3NyvHccj2JHBYdN4dcAO89HVeRDE6ry0pOWuSH/pmxRIwDbwDUeh7Vth2Cj7ydEvBRwYX9g0pHwu4DD428GA6/h/4EyXXhBc6QlIYAAAAAElFTkSuQmCC"><span
              style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Search</span></div>
        </div>
      </div>
    </div>
    <!--- 底部工具栏-->
    <div id="fbToolBar" class="fbToolBar" style="background-color: rgba(249, 249, 249, 0.2);">
      <div class="buttonBar left">
        <div class="button left" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="ZoomIn"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAT5JREFUSEu9lL8uBFEYxX8nIV6AQvAkrFdQoEAhCs1SaDyFSEjQKESzCirewJ83ESS8geLYL5nZjNmZzI3dcaubzNzfd+655/tES0stcfl/sO0lYA/oADP9/Sfw1N+fS3puuumQYtsTwCnQzUAPwBswC6wAUfACOJD0XVegCnwJbALbku7KB22vAddAT9JuEtj2IhDXXK+C5pAMfhvqJb1UwX8ptt0DFiSFr4Nl25LK/4bfr5I2UsAfwLGkowTwYebzXArYwJakUE4oLR/KlduOd7iSNJUCbk3xDTDfhseR0XiUplSsAhHFTl2zVOX4DNhJyHH4u5+U4+zBJoGTrPMegXvgvdB5EcXovG45gsUitUOoMCuWgWngC4hCg1lRle8cPvJ0q4OPDM7zXrZlLOAq+NjAQx3aNLD/+r01xT+sYJgXKCEnrQAAAABJRU5ErkJggg=="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Zoom In</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
        <div class="button left" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="thumbnails"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAFpJREFUSEtjZKARYKSRuQz0Mfj/////cfmAkZER7Ahi1IDUobgYpAlmALIFyOLEqBk1GCUY6RfGNEkV1MwsoxkEHgL0SxWjWRqchIkpEolRg1G6Db0MQk0XAwBEu8AX/3eQcwAAAABJRU5ErkJggg=="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Thumbnails</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
        <div class="button left" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="autoPlay"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAHZJREFUSEvVlNESQBEIRO3/f3Smhx50SzPRhUd0bFtBK1oo4rZ/wEREmQwAfAQOGwy2Ls0ekxgdew4cZZFWLL57Fi2BGeopXwZzAS34veASK9iGsuJ5Q5L2OBrx8+BIoXVu9fm2b3P6CckQZFTrztmmWIt5D9wBOYjUF+4kymIAAAAASUVORK5CYII="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Auto Flip</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
        <div class="button left" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="soundOn"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAIZJREFUSEvNlcEOwCAIQ+X/PxrDAWMIKJiS6GUH3Utt6UajaVETd/wFZmaWmxJRKKysWKAC1GdkZQm8w2BgC4KAPcgTWMPRgKDgPaATOFLuhmeTvyn29v8Fl63QwY/K8DQVtk03j732pZvXUhBV1FJpC4d47HkO/2xm/zjp8LLANabVF7LnJzPbsBfn4g/7AAAAAElFTkSuQmCC"><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Sound On</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
      </div>
      <div class="pageBar" style="width: 265px;">
        <div class="pageNumber" style="height: 27px; left: 920.5px; top: 10px; width: 82px; display: block;"
          id="tfPageIndex"><label><input aria-labelledby="currentPageIndex" autocomplete="off" type="text"
              id="currentPageIndexTextField" size="7" style="color: rgb(51, 51, 51); text-align: center;"></label></div>
        <div class="button" title="" style="cursor: pointer; left: 827.5px;"><img style="pointer-events:none;"
            width="auto" height="auto" alt="First"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAHBJREFUSEvV1EsOwCAIBFDn/oemcdHENspnJix0a3goghhNC03uuBw2MwNwvEW0v5b1g3iBFXQmSMFVNAUzaAizqAsr6BFW0S2sTOLaqtuuaDnxm1XF3T5W8HBAWDyE52MyeApm8DRcxS//6JWp+8c+IDp0F1Rw73kAAAAASUVORK5CYII="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">First</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none; left: 0px;">
          </div>
        </div>
        <div class="button" title="" style="cursor: pointer; left: 872.5px;"><img style="pointer-events:none;"
            width="auto" height="auto" alt="prev"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAG5JREFUSEvd0zEOQCEIA1B7/0NjGEwc/FJKGPzO5KWGgtH00OSOn8NmZgCoX1JDvocM6vMUnEUpWEFDWEWvcAX9hKvoEXZUvca9isdWtCReaav4tccVPDwQFQ9h5ZzDA9nbkU1OJVYWmoIz/X4PngjNPBemaybpAAAAAElFTkSuQmCC"><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Previous Page</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none; left: 0px;">
          </div>
        </div>
        <div class="button" title="" style="cursor: pointer; left: 1007.5px;"><img style="pointer-events:none;"
            width="auto" height="auto" alt="next"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAG5JREFUSEvd08EOwCAIA1D7/x/Nws1kUdoSdphn80QoWEMHQ+76ORwRAYD6JXVpnwOLy3A+wuAWzOA2XOEt+Ia34RP+gnMw7jbuUfyuYrXaU/RaFd/ybMPVklhwhWY7ZZhBZZhFZVhJjNwKFh+DH8hzPBc4YxHrAAAAAElFTkSuQmCC"><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Next Page</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none; left: 0px;">
          </div>
        </div>
        <div class="button" title="" style="cursor: pointer; left: 1052.5px;"><img style="pointer-events:none;"
            width="auto" height="auto" alt="Last"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAGxJREFUSEvd1EEKACAIBMD2/482OgQiGoi7l7oKY5mKJToQuetj2MwMQPnCGG+V4oWP4PPRFT6GK5wCZzgNjjgV9vgTPsHJJPp2bLVblvTelFoKj9HgCFHgbEjGsGTyJLtCut06PT7u4yqZDN6fLHQXii+akgAAAABJRU5ErkJggg=="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Last</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none; left: 0px;">
          </div>
        </div>
      </div>
      <div class="buttonBar right">
        <div class="button right" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="fullscreen"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAFhJREFUSEvtlDEOACAIA+3/H13jQiLRNAx0wpVS4QSxmg6afJfHmCRzBwCelyvtlXTEPyOFLOeOcRDwTIV6oEp8Kg5aHhSzeQG8FUXLt1nZLKX1jJuqohLf30lQFzQH+IYAAAAASUVORK5CYII="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Fullscreen</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
        <div class="button right" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="download"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAHhJREFUSEvtlEsKwDAIRGeg979xsXRhERvquAj0l00ixKcxo8SkxUlc3ANsZkZSSka65OX6wYdwPlyK/PTKjs1Wyi3C8hnAQnIddW8J3p0cmPercSCBHe4gpftkcMxcGVwncEerMUD2ewlYqeFQYmGktj6vE/B54A0HFGUXYUpl3wAAAABJRU5ErkJggg=="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Download</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
        <div class="button right" title="" style="cursor: pointer;"><img style="pointer-events:none;" width="auto"
            height="auto" alt="sharethis"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAH5JREFUSEvtlUsKwDAIRDP3P7TFhcWKRqVIu0g2+SDPyZgP1lDDEHf9A0xEBKAkphTEdjFUbKvAS2BRavtdfVKw3n409hJswdbTbK4TpIp18Ovi6UIxWIplrXgoNKfFVRwp66wf8G17y4roQnjeH/CHHnd/FvuUtt6KTrIx8AW82pgXm0fWFwAAAABJRU5ErkJggg=="><span
            style="pointer-events: none; font-size: 12px; color: rgb(255, 255, 255);">Social Share</span>
          <div class="bottomBorder"
            style="position: absolute; bottom: 0px; width: 42px; height: 2px; background-color: rgb(255, 255, 255); pointer-events: none; display: none;">
          </div>
        </div>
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
    <div class="flip_button_left" style="left: 0px; top: 379.5px;"><img width="auto" height="auto" alt="leftBotton"
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAACgCAYAAAC7b7RJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAbxJREFUeNrs3TFqw0AQBVA5ManSps0pcv8T5BRu06YKBMc2ckijIiDNfElvQKDGiPd3Je0OAh/O5/Ow13oYdlzw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8LurY/UFnx+f/vuT18vxMp5/fH5/nfYy8jf4Bfx+Pf6EsHn8L3ycMW/Xkd8Dfgp+2jq+BJ6IL4On4UvhSfhyeAq+BZ6Ab4N341vhnfh2eBc+Al6Ov0Bj4KX4NHgZPhFegk+FL45Phi+KT4cvhp+Cz9mCisSvBT47fk3wJUZ+NfDETs6q8R/jiA/3VvN4K2wfP07x1QQw+7RfUwCL3PNrCWCxB95UAON+fvtP+/QAFn/VJQdQ8p5PDaBskZMYQOkKLy2AjuVtTABda/uIADo3Nu0BdO/qWgNI2NK2BZCyn28JIKmZUR5AWienNIDENlZZAKk9vJIAkhuYUwHMVschu25t73sAw8yfnx78lQs8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PPw+6keAAQCvwDcYo0CGtQAAAABJRU5ErkJggg==">
    </div>
    <!--右边箭头-->
    <div class="flip_button_right" style="right: 0px; top: 379.5px;"><img width="auto" height="auto" alt="rightBotton"
        src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAD8AAACgCAYAAAC7b7RJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAb5JREFUeNrs3cFqwkAQBmC1padee/Up+v5P0KfINdeeCsUmEKEUcyi4M7PuNyBiQOH7SbK7kwWPl8vlMGqdDgMXPDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PPxw9XzPH3t9ejkvb2/bx3l5Tf/5/uf3V7/4Fb4APrYg3rdj0yin/XxFbyGsZ8F5FPzUUwAtbnjdBNDqbt9FAC2HuvIBtB7nSwcQMckpG0DUDK9kAJHT23IBRM/tSwWQsbApE0DWqu5mANvCaIglbXoA2ev51AAqNDPSAqjSyUkJoFIbKzyAUj28BRwaQLkGZmQAJbu3UQGUbV3vBTAEfpRx/mZdnwH8aYXPD4/fg2+XwuPio+Dl8JHwavhQeCV8OLwKPgVeAZ8Gz8anwjPx6fAs/N7MLXwTw2lUeDS+FDwSXw4ehS8Jj8CXhbfGl4a3xJeHt8J3AW+B7wbeAt8NfK17772df+25LQ1f6+ivXODh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4ceoHwEGADezNUZr3+GBAAAAAElFTkSuQmCC"
        style="opacity: 1;"></div>
    <!-- <div class="flip_button_first" style="left: 10px; bottom: 86px;"><img width="40px" height="40px" alt="firstButton"
        src="@/assets/images/common//slide_firstButton.png">
    </div>
    <div class="flip_button_last" style="right: 10px; bottom: 86px;"><img width="40px" height="40px" alt="lastButton"
        src="@/assets/images/common/slide_lastButton.png"></div> -->
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, nextTick } from 'vue';
import { useMessage } from '@/hooks/web/useMessage'
import { albumViewApi, albumLikeApi } from '@/api/album/ElectronicAlbumApi';
import { PageFlip } from 'page-flip';

const { createMessage } = useMessage();

const recordId = ref('');
const albumData = ref(null);
const likeCount = ref(0)
const imgs = ref([])
const bookContainer = ref(null);
//当前页码
const currentPage = ref(0);
const winHeight = ref(0);
const winWidth = ref(0);

onMounted(async () => {
  const route = useRoute();
  recordId.value = route.params.recordId;
  updateDimensions();
  await initData()
  
})

const updateDimensions = () => {
  winHeight.value = window.innerHeight;
  winWidth.value = window.innerWidth;
};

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

  nextTick(() =>{
    loadFlip();
  })
  
}

function loadFlip() {
  const pageFlip = new PageFlip(bookContainer.value, {
    width: 500, // base page width
    height: 405, // base page height

    size: "stretch",
    // set threshold values:
    minWidth: 315,
    maxWidth: 1000,
    minHeight: 420,
    maxHeight: 1350,
    startZIndex: 0,
    startPage: 0,
    swipeDistance: 20,
    maxShadowOpacity: 0.5, // Half shadow intensity
    showCover: true,
    mobileScrollSupport: false // disable content scrolling on mobile devices
  });
  // pageFlip.loadFromImages(imgs.value);
  pageFlip.loadFromHTML(document.querySelectorAll('.page'));

  //pageFlip.flipPrev(); // Turn to the previous page (with animation)
  //pageFlip.flipNext(); // Turn to the next page (with animation)

  // triggered by page turning
  pageFlip.on("flip", (e: any) => {
      console.log('flip', e);
      currentPage.value = e.data;
  });

  // triggered when the state of the book changes
  pageFlip.on("changeState", (e: any) => {
    console.log('changeState', e);
  });

  // triggered when page orientation changes
  pageFlip.on("changeOrientation", (e: any) => {
    console.log('changeOrientation', e);
  });
}

async function handleLikeClick() {
  const result = await albumLikeApi(recordId.value)
  if (result.code === 200) {
    createMessage.success('点赞成功')
    likeCount.value = likeCount.value + 1
  } else {
    createMessage.error('点赞失败')
  }
}

</script>

<style scoped lang="scss">
@import './css/album.scss';
@import './css/style.scss';
</style>