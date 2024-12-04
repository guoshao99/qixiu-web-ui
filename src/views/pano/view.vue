<!-- eslint-disable vue/multi-word-component-names -->
<template>

  <div v-if="isAuthPassword" class="password-container">
    <div class="password-form">
      <h3>输入密码查看详情</h3>
      <input type="text" placeholder="请输入访问密码" v-model="accessPassword" maxlength="20" />
      <button class="confirm" @click="checkPassword">确定</button>
    </div>
  </div>

  <div class="pano" v-if="isShowPano">
    <div class="notice-container" v-if="panoSceneData[panoSceneSelectIndex]?.showCaptions">
       <div class="notice-text" :style="noticeTextStyle">
        {{ panoSceneData[panoSceneSelectIndex].captions || panoSceneData[panoSceneSelectIndex].sceneName }}
       </div>
    </div>
    <div v-show="panoSceneData?.length > 0" id="panoramaViewer" class="pano_canvas"></div>
    <div class="pano_top mt-35">
      <div class="pano_top_left">
        <div class="pano_top_title" :style="'color:' + pageColorConfig?.fontDefaultColor">
          <span v-show="vrPanoramaSetting.showCreatorNickname">创作者: {{ vrPanorama?.author }}</span
          ><span v-show="vrPanoramaSetting.pageViewSwitch">人气：{{ vrPanorama?.pageView }} </span>
        </div>
        <div v-if="customLogoConfig.logoType != 'NOT_DISPLAY'" class="pano_top_logo">
          <img
            v-if="customLogoConfig.logoType == 'CUSTOM_LOGO'"
            :src="customLogoConfig.cusLogo"
            :style="'transform: scale(' + customLogoConfig.scaleRatio / 100 + ');'"
            @click="handleLogoOperation"
          />
          <img v-else :src="systemTmLogo" style="transform: scale(0.1)" />
        </div>
      </div>
      <div class="pano_top_rigth">
        <ul class="pano_top_icon">
          <li
            v-show="vrPanoramaSetting.fullScreenSwitch && !isIos()"
            :style="'background-color: ' + pageColorConfig?.backgroundColor"
            @click.stop="handleFullScreenClick"
          >
            <svg
              t="1718957699198"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2543"
              width="24"
              height="24"
            >
              <path
                d="M547.4 197.4v46l200.3 0.1L546.1 444l32.4 32.6 201.9-200.7v200.9h46V197.5zM471.4 584.4l-32.6-32.6L243.6 747V547.9h-46v278.7h279v-46H275z"
                p-id="2544"
                :fill="pageColorConfig?.iconDefaultColor"
              ></path>
            </svg>
          </li>
          <li
            v-show="vrPanorama.id && isWithMusic"
            :style="'background-color: ' + pageColorConfig?.backgroundColor"
            @click.stop="handleMusicClick"
          >
            <svg
              v-if="musicIsPlay"
              t="1719019564696"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="8445"
              width="24"
              height="24"
            >
              <path
                d="M881.66796875 695.77929688c-1.23046875-12.65625-5.18554688-24.52148438-11.07421875-35.41992188h1.14257813V188.2109375c0-20.30273438-9.84375-39.63867188-26.98242188-53.0859375C823.74804688 118.77734375 795.0078125 113.06445312 767.76171875 119.83203125L394.578125 213.61132812c-35.06835938 8.7890625-58.62304688 36.2109375-58.62304688 68.29101563v414.58007813c-24.2578125-12.04101563-53.52539063-17.84179688-84.46289062-14.85351563-74.97070313 7.3828125-131.04492188 63.28125-125.06835938 124.8046875 5.625 56.953125 62.578125 98.87695313 130.60546876 98.87695313 5.36132813 0 10.81054688-0.26367188 16.25976562-0.79101563 74.97070313-7.3828125 131.04492188-63.28125 125.06835938-124.71679688 0-0.26367188-0.08789063-0.52734375-0.08789063-0.79101562h0.79101562V452.84960937l409.74609376-101.51367187V607.80078125c-22.06054688-8.7890625-47.37304688-12.74414063-73.91601563-10.10742188-74.97070313 7.3828125-131.04492188 63.28125-125.06835938 124.80468751 5.625 56.953125 62.578125 98.87695313 130.60546876 98.87695312 5.36132813 0 10.81054688-0.26367188 16.25976562-0.79101562 74.8828125-7.3828125 130.95703125-63.36914063 124.98046875-124.8046875zM267.13671875 841.85351563c-39.7265625 3.8671875-75.41015625-15.1171875-77.95898438-41.48437501-2.54882813-26.3671875 28.74023438-51.94335938 68.46679688-55.8984375 3.42773438-0.3515625 6.85546875-0.52734375 10.28320313-0.52734375 35.33203125 0 65.30273438 17.9296875 67.67578124 42.01171875 2.54882813 26.3671875-28.74023438 51.94335938-68.46679687 55.8984375z m131.8359375-451.84570313v-108.10546875c0-0.79101563 2.8125-5.09765625 10.8984375-7.11914063l373.27148438-93.69140624c9.31640625-2.37304688 18.28125 0.17578125 22.85156249 3.77929687 1.84570313 1.49414063 2.72460938 2.8125 2.72460938 3.33984375v100.28320313L398.97265625 390.0078125z m351.47460938 367.734375c-39.81445313 3.8671875-75.41015625-15.1171875-77.95898438-41.484375-2.54882813-26.3671875 28.74023438-51.94335938 68.46679688-55.8984375 3.42773438-0.3515625 6.85546875-0.52734375 10.28320312-0.52734375 35.33203125 0 65.30273438 17.9296875 67.67578125 42.01171875 2.54882813 26.45507813-28.74023438 52.03125-68.46679688 55.8984375z"
                :fill="pageColorConfig?.iconDefaultColor"
                p-id="8446"
              ></path>
            </svg>
            <svg
              v-else
              id="mx_n_1719106970442"
              t="1719106970442"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="1705"
              width="24"
              height="24"
            >
              <path
                d="M970.9568 77.2096a27.648 27.648 0 0 0-19.456-7.7824 26.4192 26.4192 0 0 0-19.2512 8.3968l-800.5632 819.2a28.2624 28.2624 0 0 0-7.9872 20.48 27.8528 27.8528 0 0 0 8.3968 19.456 27.0336 27.0336 0 0 0 19.2512 7.7824 27.648 27.648 0 0 0 20.48-8.192l800.5632-819.2a28.0576 28.0576 0 0 0 7.7824-20.48 27.648 27.648 0 0 0-9.216-19.6608zM356.9664 607.8464l49.152-50.3808v-158.72l180.224-25.8048 56.32-57.7536L406.1184 348.16v-126.976l380.928-54.6816 56.5248-57.7536-462.848 66.9696h-2.6624a24.3712 24.3712 0 0 0-20.48 24.1664zM139.4688 798.72c0-35.84 44.4416-66.1504 99.1232-69.4272l45.2608-46.2848a202.3424 202.3424 0 0 0-35.6352-3.2768C159.5392 679.5264 90.112 731.7504 90.112 798.72a98.304 98.304 0 0 0 20.48 61.44l35.2256-36.0448A47.104 47.104 0 0 1 139.4688 798.72zM843.5712 336.0768v307.2a189.2352 189.2352 0 0 0-108.7488-32.1536c-88.6784 0-158.1056 52.224-158.1056 118.9888s69.4272 118.9888 158.1056 118.9888 157.9008-52.224 157.9008-118.9888V255.3856l-83.5584 85.6064zM734.8224 800.768c-58.9824 0-108.7488-31.9488-108.7488-69.8368s49.7664-69.632 108.7488-69.632 108.7488 31.9488 108.7488 69.632-49.7664 69.8368-108.7488 69.8368zM304.5376 857.7024L245.76 917.504h2.048c88.4736 0 157.9008-52.224 157.9008-118.9888V753.664l-49.3568 50.9952a75.776 75.776 0 0 1-51.8144 53.0432z"
                :fill="pageColorConfig?.iconDefaultColor"
                p-id="1706"
              ></path>
            </svg>
          </li>
          <li
            v-show="vrPanoramaSetting.vrModeSwitch"
            :style="'background-color: ' + pageColorConfig?.backgroundColor"
            @click.stop="handleVrModeClick"
          >
            <svg
              t="1718958305235"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="2549"
              width="24"
              height="24"
            >
              <path
                d="M960.512 430.08c-1.024-7.168-2.048-14.336-4.096-21.504-8.192-53.248-52.224-95.232-105.472-101.376-234.496-27.648-443.392-27.648-678.912 0-54.272 6.144-97.28 48.128-105.472 101.376-1.024 8.192-3.072 15.36-4.096 21.504C55.296 475.136 51.2 497.664 51.2 567.296c0 69.632 4.096 92.16 12.288 137.216 1.024 6.144 2.048 13.312 4.096 21.504 10.24 54.272 53.248 95.232 106.496 101.376 62.464 8.192 104.448 12.288 128 14.336h3.072c45.056 4.096 97.28-39.936 172.032-142.336 1.024-1.024 2.048-3.072 4.096-4.096 12.288-13.312 22.528-19.456 31.744-19.456 9.216 0 19.456 6.144 31.744 19.456 1.024 2.048 2.048 3.072 4.096 4.096 70.656 97.28 124.928 143.36 167.936 143.36h4.096c21.504-2.048 64.512-6.144 131.072-14.336 55.296-7.168 98.304-48.128 106.496-101.376 1.024-8.192 3.072-15.36 4.096-21.504 8.192-45.056 12.288-67.584 12.288-137.216-2.048-70.656-6.144-93.184-14.336-138.24zM308.224 800.768h-3.072c-22.528-2.048-65.536-6.144-126.976-14.336-35.84-4.096-64.512-31.744-71.68-68.608-1.024-7.168-2.048-14.336-4.096-21.504-7.168-43.008-10.24-63.488-10.24-129.024 0-65.536 3.072-86.016 11.264-130.048 1.024-7.168 2.048-14.336 4.096-22.528 5.12-34.816 34.816-62.464 70.656-66.56C285.696 334.848 389.12 328.704 491.52 327.68c-1.024 250.88-26.624 321.536-43.008 342.016l-3.072 3.072-1.024 1.024C358.4 791.552 320.512 801.792 308.224 800.768z m612.352-103.424c-1.024 7.168-2.048 14.336-4.096 22.528-6.144 35.84-34.816 62.464-71.68 67.584-64.512 8.192-107.52 12.288-128 14.336-13.312 1.024-51.2-10.24-137.216-128l-1.024-1.024-3.072-3.072c-16.384-19.456-41.984-91.136-43.008-342.016 102.4 1.024 205.824 7.168 314.368 20.48 35.84 4.096 64.512 31.744 70.656 66.56 1.024 8.192 3.072 15.36 4.096 22.528 7.168 44.032 10.24 64.512 10.24 130.048 0 65.536-3.072 86.016-11.264 130.048z m-786.432-450.56c10.24-23.552 31.744-39.936 57.344-43.008 9.216-1.024 17.408-2.048 24.576-3.072 8.192-1.024 14.336-2.048 20.48-2.048C322.56 189.44 412.672 184.32 512 184.32c95.232 0 187.392 4.096 275.456 13.312 6.144 1.024 15.36 2.048 24.576 3.072 6.144 1.024 13.312 2.048 20.48 2.048 25.6 3.072 47.104 19.456 57.344 43.008 4.096 10.24 0 22.528-10.24 26.624-10.24 4.096-22.528 0-26.624-10.24-4.096-10.24-14.336-17.408-24.576-18.432-7.168-1.024-14.336-2.048-21.504-2.048-9.216-1.024-17.408-2.048-23.552-3.072C696.32 229.376 605.184 225.28 512 225.28c-97.28 0-186.368 5.12-271.36 14.336-6.144 1.024-12.288 1.024-19.456 2.048s-15.36 2.048-25.6 3.072c-10.24 1.024-20.48 8.192-24.576 18.432-3.072 8.192-11.264 12.288-19.456 12.288-3.072 0-5.12 0-8.192-2.048-9.216-4.096-14.336-15.36-9.216-26.624zM291.84 450.56C221.184 450.56 163.84 507.904 163.84 578.56S221.184 706.56 291.84 706.56c7.168 0 14.336-4.096 17.408-10.24 15.36-26.624 30.72-48.128 45.056-62.464 13.312-13.312 31.744-25.6 54.272-36.864 7.168-3.072 11.264-10.24 11.264-18.432C419.84 507.904 362.496 450.56 291.84 450.56z m33.792 154.624c-14.336 14.336-29.696 34.816-45.056 59.392-43.008-5.12-75.776-41.984-75.776-86.016 0-48.128 38.912-87.04 87.04-87.04 44.032 0 79.872 32.768 86.016 74.752-20.48 12.288-37.888 24.576-52.224 38.912zM732.16 450.56C661.504 450.56 604.16 507.904 604.16 578.56c0 8.192 5.12 15.36 12.288 18.432 20.48 9.216 38.912 22.528 58.368 39.936 15.36 15.36 28.672 33.792 39.936 57.344 3.072 7.168 10.24 12.288 18.432 12.288C802.816 706.56 860.16 649.216 860.16 578.56S802.816 450.56 732.16 450.56z m12.288 214.016c-11.264-22.528-25.6-41.984-41.984-57.344-18.432-17.408-36.864-30.72-56.32-40.96 6.144-41.984 41.984-74.752 86.016-74.752 48.128 0 87.04 38.912 87.04 87.04 0 44.032-32.768 79.872-74.752 86.016z"
                p-id="2550"
                :fill="pageColorConfig?.iconDefaultColor"
              ></path>
            </svg>
          </li>
          <li
            v-show="vrPanoramaSetting.viewpointSwitch"
            :style="'background-color: ' + pageColorConfig?.backgroundColor"
            @click.stop="handleViewpointClick"
          >
            <svg
              t="1718958395814"
              class="icon"
              viewBox="0 0 1024 1024"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              p-id="3645"
              width="24"
              height="24"
            >
              <path
                d="M751.889872 435.980334a339.823009 339.823009 0 0 0-479.779744 0l-50.34415 50.34415a37.00295 37.00295 0 0 0 0 52.357915l50.34415 50.34415a339.823009 339.823009 0 0 0 479.779744 0l50.34415-50.34415a37.00295 37.00295 0 0 0 0-52.357915z m28.444445 80.550639l-50.34415 50.34415a309.113078 309.113078 0 0 1-436.483776 0l-50.344149-50.34415a6.544739 6.544739 0 0 1-1.762045-4.530973 6.293019 6.293019 0 0 1 2.013766-4.530973l50.344149-50.34415a308.609636 308.609636 0 0 1 436.483776 0l50.344149 50.34415a6.293019 6.293019 0 0 1 2.013766 4.530973 6.041298 6.041298 0 0 1-2.265486 4.530973z"
                :fill="pageColorConfig?.iconDefaultColor"
                p-id="3646"
              ></path>
              <path
                d="M512 427.92527a84.07473 84.07473 0 1 0 84.07473 83.823009A83.823009 83.823009 0 0 0 512 427.92527z m0 142.725664a58.902655 58.902655 0 1 1 58.902655-58.902655 58.902655 58.902655 0 0 1-58.902655 59.154376z"
                :fill="pageColorConfig?.iconDefaultColor"
                p-id="3647"
              ></path>
              <path
                d="M512 0a512 512 0 1 0 512.251721 512A512.755162 512.755162 0 0 0 512 0z m0 998.827925a486.827925 486.827925 0 1 1 487.079646-486.827925 487.331367 487.331367 0 0 1-487.079646 486.827925z"
                :fill="pageColorConfig?.iconDefaultColor"
                p-id="3648"
              ></path>
            </svg>
          </li>
          <li
            v-show="vrPanoramaSetting.showGyroscopeIcon && isMobile()"
            :style="'background-color: ' + pageColorConfig?.backgroundColor"
            @click.stop="handleGyroscopeClick"
          >
            <svg width="24" height="24" xmlns:xlink="http://www.w3.org/1999/xlink" v-if="!gyroscopeStatus">
              <path
                d="m8.543 7.037 3.973 3.973-1.414 1.415L7.13 8.45c-.222 1.098.386 2.599 1.497 4.1l-1.403 1.403C5.377 11.404 4.76 8.708 5.617 6.94L4.031 5.354l1.414-1.415 1.586 1.586c.29-.14.612-.243.957-.305 1.75-.315 3.937.376 6.058 1.911l-1.403 1.403c-1.501-1.11-3.002-1.72-4.1-1.497Zm-3.74 6.159c-1.212 2.471-1.277 4.88-.161 5.996.347.348.815.6 1.35.727 1.606.383 3.826-.245 6.148-1.739 1.986.983 3.926 1.182 5.255.537l1.343 1.344 1.414-1.415-1.343-1.343c.665-1.37.433-3.383-.626-5.43 1.195-2.079 1.67-4.036 1.328-5.472a2.826 2.826 0 0 0-.727-1.35 2.825 2.825 0 0 0-1.35-.727c-1.067-.255-2.453-.054-3.959.574l1.548 1.548c1.04-.363 1.91-.42 2.347.018 1.172 1.172-1.192 5.436-3.536 7.779-2.343 2.343-6.606 4.707-7.778 3.535-.535-.535-.333-1.714.268-3.06l-1.522-1.522Zm12.166.496a19.733 19.733 0 0 1-3.1 3.22c.774.309 1.49.42 2.082.279l1.332-1.332c.146-.614.02-1.361-.314-2.167Z"
                fill-rule="evenodd"
                :fill="pageColorConfig?.iconDefaultColor"
              />
            </svg>
            <svg width="24" height="24" xmlns:xlink="http://www.w3.org/1999/xlink" v-else>
              <path d="m19.778 2.808-16.97 16.97 1.414 1.414 16.97-16.97-1.414-1.414Zm-12.61 9.781 1.398-1.398c-.674-1.148-1.001-2.242-.829-3.093l1.962 1.96 1.414-1.413L9.15 6.683c.852-.172 1.946.156 3.094.83l1.398-1.399c-1.808-1.065-3.598-1.508-5.046-1.248a3.689 3.689 0 0 0-.957.306L6.054 3.586 4.64 5l1.586 1.586c-.732 1.51-.378 3.763.942 6.003Zm8.576-8.576-1.096 1.096-.564-.564a9.592 9.592 0 0 1 1.66-.532ZM12.75 17.827c-1.424.916-2.808 1.507-4.073 1.74l4.79-4.79c.35-.291.679-.59.977-.888.298-.298.597-.627.888-.977l4.79-4.79c-.195 1.057-.644 2.206-1.329 3.398 1.058 2.047 1.29 4.059.626 5.43l1.343 1.343-1.414 1.414-1.343-1.343c-1.33.644-3.27.446-5.255-.537ZM4.567 15.19l1.596-1.597-.752-.752c-.4.817-.684 1.606-.844 2.349Zm13.01-1.853a19.735 19.735 0 0 1-3.1 3.22c.774.31 1.49.42 2.083.28l1.331-1.332c.146-.614.021-1.361-.313-2.168Z" 
                fill-rule="evenodd" 
                :fill="pageColorConfig?.iconDefaultColor">
              </path>
            </svg>
          </li>
          <!-- <li><img src="../../static/images/login/account.png" alt="icon" /></li> -->
        </ul>
      </div>
    </div>
    <div class="pano_bottom">
      <div v-show="showSceneSelect">
        <div class="pano_bottom_imgBox" :style="'background:' + pageColorConfig?.backgroundColor">
          <swiper
            :slidesPerView="'auto'"
            :centeredSlides="true"
            :spaceBetween="10"
            :centerInsufficientSlides="true"
            :centeredSlidesBounds="true"
            class="mySwiper"
          >
            <swiper-slide v-for="(item, index) in panoSceneData">
              <div
                :key="index"
                :class="panoSceneSelectIndex == index ? 'CheckImg' : ''"
                class="bottom_imgBox"
                :style="
                  panoSceneSelectIndex == index
                    ? 'border-color: ' + pageColorConfig.fontSelectColor
                    : 'border-color: ' + pageColorConfig.fontDefaultColor
                "
                @click.stop="handleSceneClick(item, index)"
              >
                <img :src="item.sceneCover" alt="" />
                <span :style="'color: ' + pageColorConfig.fontDefaultColor">{{ item.sceneName }}</span>
              </div>
            </swiper-slide>
          </swiper>
          <!-- <div class="bottom_imgBox">
            <img src="https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/665e7d641c67db9db097386c.jpg" alt="" />
            <span>spahere</span>
          </div> -->
        </div>
        <div class="pano_bottom_groupTow" 
          :style="'background:' + pageColorConfig?.backgroundColor"
          v-if="childrenGroups.length > 0"
        >
          <swiper
            :slidesPerView="'auto'"
            :centeredSlides="true"
            :spaceBetween="10"
            :centerInsufficientSlides="true"
            :centeredSlidesBounds="true"
            class="mySwiper"
          >
            <swiper-slide v-for="(item, index) in childrenGroups">
              <div
                :key="index"
                :class="index == panoTwoGroupSelectIndex ? 'Check' : ''"
                class="groupTow pd_5 group-font-size"
                :style="
                  'color: ' +
                  pageColorConfig.fontDefaultColor +
                  ';' +
                  (panoTwoGroupSelectIndex == index ? 'border-bottom-color :' + pageColorConfig.fontSelectColor : '')
                "
                @click.stop="handleGroupClick(item, index)"
              >
                {{ item.groupName }}
              </div>
            </swiper-slide>
          </swiper>
          <!-- <div class="pd_5">二级分组</div> -->
        </div>

        <div class="mt-10" v-else></div>

        <div class="pano_bottom_group" :style="'background:' + pageColorConfig?.backgroundColor">
          <swiper
            :slidesPerView="'auto'"
            :centeredSlides="true"
            :spaceBetween="10"
            :centerInsufficientSlides="true"
            :centeredSlidesBounds="true"
            class="mySwiper"
          >
            <swiper-slide v-for="(item, index) in panoramaData.vrPanoramaGroup">
              <div
                :key="index"
                class="group pd_5 group-font-size"
                :style="
                  'color: ' +
                  pageColorConfig.fontDefaultColor +
                  ';' +
                  (panoFirstGroupSelectIndex == index ? 'border-bottom-color :' + pageColorConfig.fontSelectColor : '')
                "
                :class="index == panoFirstGroupSelectIndex ? 'Check' : ''"
                @click.stop="handleGroupClick(item, index)"
              >
                {{ item.groupName }}
              </div>
            </swiper-slide>
          </swiper>
        </div>
      </div>
      <div class="pano_bottom_svgBox">
        <div class="bottom_svgBox_left">
          <ul
            class="bottom_svgBox_icon" 
            :style="'color:' + pageColorConfig?.fontDefaultColor"
            >
              <li v-show="vrPanoramaSetting.sceneSelectionSwitch" @click.stop="handleShowSceneClick">
                <img :src="vrPanoramaSetting.sceneSelectionLogo" alt="icon" />
                <div>场景选择</div>
              </li>
          </ul>
        </div>
        <div class="bottom_svgBox_rigth">
          <ul class="bottom_svgBox_icon" :style="'color:' + pageColorConfig?.fontDefaultColor">
            <li v-show="vrPanoramaSetting.introductionSwitch" @click.stop="handleShowContentClick(ModalOpenType.INTRODUCTION)">
              <img :src="vrPanoramaSetting.introductionLogo" alt="icon" />
              <div>简介</div>
            </li>
            <li v-show="vrPanoramaSetting.shareSwitch" @click.stop="handleShowContentClick(ModalOpenType.SHARE_WORKS)">
              <img :src="vrPanoramaSetting.shareLogo" alt="icon" />
              <div>分享</div>
            </li>
            <li v-show="vrPanoramaSetting.likeSwitch" @click.stop="handleLikeClick">
              <img :src="vrPanoramaSetting.likeLogo" alt="icon" />
              <div>{{ likeCount > 0 ? likeCount : '点赞' }}</div>
            </li>
            <li v-show="vrPanoramaSetting.messageSwitch" @click.stop="handleMessageClick">
              <img :src="vrPanoramaSetting.messageLogo" alt="icon" />
              <div>留言</div>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <!---作品简介|文本等内容展示-->
    <ModalComponent
      :show="showModalComponent"
      :width="modalComponentPopup.width"
      :position="modalComponentPopup.position"
      :modalStyle="modalComponentStyle"
      :showButtons="false"
      @close="ModalComponentClose"
      :title="modalComponentPopup.title"
      :maskClosable="true"
    >
      <div class="introduction" v-if="modalComponentPopup.modalType === ModalOpenType.INTRODUCTION 
      || modalComponentPopup.modalType === ModalOpenType.MARKER_TEXT">
        <div class="introduction-c">
          <div class="content">{{ modalComponentPopup.content }}</div>
        </div>
      </div>
      <div class="introduction" v-if="modalComponentPopup.modalType === ModalOpenType.MARKER_ARTICLE">
        <div class="introduction-c">
          <div class="content" v-html="modalComponentPopup.content"></div>
        </div>
      </div>
      <div class="share-content" v-if="modalComponentPopup.modalType === ModalOpenType.SHARE_WORKS">
        <div class="share-content-1">
          <div class="share-mobile-qrcode">
            <div class="share-mobile-choose">
              <div
                class="choose-mobile-item radius-left-tb5"
                :class="shareMobileChooseType == 'WORK' ? 'choose-mobile-item-active' : ''"
                @click.stop="handleShareMobileChoose('WORK')"
                >分享本作品</div
              >
              <div
                class="choose-mobile-item radius-right-tb5"
                :class="shareMobileChooseType == 'SCENE' ? 'choose-mobile-item-active' : ''"
                @click.stop="handleShareMobileChoose('SCENE')"
                >分享当前场景</div
              >
            </div>
          </div>
          <div v-show="isMobile()">
            <div class="qr-mobile-content">
              <img class="qrImg-mobile" :src="shareQRCodeImage" />
            </div>
            <p class="q-mobile-mark">长按保存二维码</p>
            <div class="share-click">
              <div class="share-btn" @click.stop="handleCopyShareLink('LINK')">复制地址 </div>
            </div>
          </div>
          <!---pc分享-->
          <div v-show="!isMobile()" class="share_pc_copy_content">
            <div class="share_pc_copy_content_C">
              <div class="qr_content"><span>加载中</span><img class="qrImg" :src="shareQRCodeImage" /></div>
              <div class="share_pc_copy_code">
                <div class="copy_code">
                  <p class="" @click.stop="handleCopyShareLink('LINK')">作品地址<span>复制地址</span></p>
                  <div class="copy_code_btn_input">
                    <input class="input_txt" :value="panoLink" readonly/>
                  </div>
                </div>
                <div class="copy_code" style="padding-top: 30px">
                  <p class="" @click.stop="handleCopyShareLink('CODE')">嵌入网站代码<span>复制地址</span></p>
                  <div class="copy_code_btn_input">
                    <input class="input_txt" :value="panoIframeLink" readonly/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalComponent>
    <MyVideo @close="videoClose" :show="videoShow" :src="currHotMarker?.videoUrl" :title="currHotMarker?.title"></MyVideo>
  </div>
  <!-- 打电话-->
  <!-- <ModalComponent
    :show="showModalPhone"
    title="打电话"
    :showButtons="false"
    @close="ModalComponentClosePhone"
    width="100%"
  >
    <div class="contact-container">
      <div class="avatar">
        <img :src="avatarImagePath" alt="Avatar">
      </div>
      <div class="contact-info">
        <p>联系人：张三</p>
        <p>联系号码：1234567890</p>
      </div>
      <div class="image">
        <img :src="avatarImagePath" alt="Image">
      </div>
    </div>
  </ModalComponent> -->
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { vrPanoViewApi, vrPanoLikeApi } from '@/api/pano/VrPanoramaApi'
import { checkPasswordSwitchApi, validPasswordApi } from '@/api/pano/VrPanoramaSettingApi'
import { getOneByTypeLogoApi } from '@/api/pano/VrdefaultLogoApi'
import { usePanoInfoState } from '@/store/modules/pano'
import { isMobile, isIos } from '@/utils/is'
import { copyText } from '@/utils/copyTextToClipboard'
import { Viewer, Cache, utils } from '@photo-sphere-viewer/core'
import { EquirectangularTilesAdapter } from '@photo-sphere-viewer/equirectangular-tiles-adapter';
import { AutorotatePlugin } from '@photo-sphere-viewer/autorotate-plugin'
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import { GyroscopePlugin } from '@photo-sphere-viewer/gyroscope-plugin';
import { StereoPlugin } from '@photo-sphere-viewer/stereo-plugin';
import '@photo-sphere-viewer/core/index.css'
import '@photo-sphere-viewer/markers-plugin/index.css';
import QRCode from 'qrcode'
import localTMLogoUrl from '@/assets/logo.png'
import localYDLogoUrl from '@/assets/logo-r.png'
import { useMessage } from '@/hooks/web/useMessage'
import { MarkerWay, MarkerType, LinkOpenType, ModalOpenType } from '@/enums/panoramaEnum';
import ModalComponent from '@/components/Modal/index.vue';
import MyVideo from '@/components/MyVideo/index.vue';
import { useRouter } from 'vue-router';
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/free-mode';

import { FreeMode } from 'swiper/modules';

const router = useRouter();

const { createMessage } = useMessage();

const panoInfoState = usePanoInfoState()

const recordId = ref('')
// 数据属性
const panoramaData = ref({})
const vrPanorama = ref({})
const vrPanoramaSetting = ref({})
const vrPanoramaScene = ref([])
const vrPanoramaGroup = ref([])

const childrenGroups = ref([])

const customLogoConfig = ref({})
const pageColorConfig = ref({})
const panoFirstGroupSelectIndex = ref(0)
const panoTwoGroupSelectIndex = ref(0)

const panoSceneData = ref([])
const panoSceneSelectIndex = ref(0)

const isShowPano = ref(false);
const isAuthPassword = ref(false);
const accessPassword = ref(null);

//底部图标属性
const showSceneSelect = ref(false)
const likeCount = ref(0)
//简介，文本相关展示对象
const showModalComponent = ref(false)
const modalComponentPopup = reactive({
  position: 'center',
  width: '70%',
  height: '500px',
  title: '简介',
  content: null,
  modalType: null,
})
const modalComponentStyle = ref({
  borderBottomRightRadius: '5px',
  borderBottomLeftRadius: '5px'
})

//枚举 作品：WORK  场景：SCENE
const shareMobileChooseType = ref('WORK')
const panoLink = ref('')
const panoIframeLink = ref('')
const shareQRCodeImage = ref('')
const systemTmLogo = ref('') //透明logo
const systemYDLogo = ref('') //有底logo

//音频实例
let innerAudioContext: HTMLAudioElement | null = null;
let musicIsPlay = ref(false)
let isWithMusic = ref(false)

const gyroscopeStatus = ref(false);

//全景viewer 实例
let viewer: Viewer | null = null
let markersPlugin = ref(null);
const autorotate = ref(null);
const gyroscopePlugin = ref(null);
const currHotMarker = ref(null);
Cache.enabled = true
Cache.ttl = 300
Cache.maxItems = 3

const showModalPhone = ref(false);
import avatarImagePath from '@/assets/images/common/contact-pic.png';

const videoShow = ref(false);
const noticeTextStyle = ref(null);

const swiperModules = ref([FreeMode]);

onMounted(async () => {
  const route = useRoute();
  recordId.value = route.params.recordId;

  const openPassword = await checkPasswordOpen()

  if (!openPassword) {
    initData();
  }
  

  if (isMobile()) {
    modalComponentPopup.position = 'bottom'
    modalComponentPopup.width = '100%'
    modalComponentStyle.value.borderBottomLeftRadius = '0px';
    modalComponentStyle.value.borderBottomRightRadius = '0px';
  }
  panoLink.value = window.location.href
  panoIframeLink.value =
    '<iframe src="' + panoLink.value + '" frameborder=0 allowfullscreen height="100%" width="100%"></iframe>'
})

onMounted(() => {
  window.onresize = () => {
    if (isMobile()) {
      modalComponentPopup.position = 'bottom'
      modalComponentPopup.width = '100%'

      modalComponentStyle.value.borderBottomLeftRadius = '0px';
      modalComponentStyle.value.borderBottomRightRadius = '0px';
    } else {
      modalComponentPopup.position = 'center'
      modalComponentPopup.width = '70%'

      modalComponentStyle.value.borderBottomLeftRadius = '5px';
      modalComponentStyle.value.borderBottomRightRadius = '5px';
    }
  }
})

async function checkPasswordOpen(){
  const openPassword = await checkPasswordSwitchApi(recordId.value);
  isShowPano.value = !openPassword;
  isAuthPassword.value = openPassword;
  return openPassword;
}

async function checkPassword() {
  if(!accessPassword.value) {
    createMessage.error('请输入访问密码');
    return;
  }
  const checkOk = await validPasswordApi(recordId.value, accessPassword.value);
  if(checkOk) {
    isShowPano.value = true;
    isAuthPassword.value = false;
    initData();
  } else {
    createMessage.error('访问密码有误');
  }
}

async function initData() {

  panoramaData.value = await vrPanoViewApi(recordId.value)
  vrPanorama.value = panoramaData.value.vrPanorama
  vrPanoramaScene.value = panoramaData.value.vrPanoramaScene
  vrPanoramaGroup.value = panoramaData.value.vrPanoramaGroup
  vrPanoramaSetting.value = panoramaData.value.vrPanoramaSetting
  customLogoConfig.value = panoramaData.value.vrPanoramaSetting?.customLogoConfig
  pageColorConfig.value = panoramaData.value.vrPanoramaSetting?.pageColorConfig

  likeCount.value = vrPanorama.value?.likeCount
  showSceneSelect.value = vrPanoramaSetting.value.sceneSelectionSwitch && vrPanoramaSetting.value.sceneSelectionBar

  let data = panoramaData.value
  let isExists = data.vrPanoramaGroup.length > 0
  let isExistsChildren = false
  //一级分组存在
  if (isExists) {
    isExistsChildren = data.vrPanoramaGroup[0].children.length > 0
  }
  if (isExists && isExistsChildren) {
    childrenGroups.value = data.vrPanoramaGroup[0].children
  }
  //获取默认场景
  if (isExists) {
    let groupId = null
    if (isExistsChildren) {
      groupId = data.vrPanoramaGroup[0].children[0].id
    } else {
      groupId = data.vrPanoramaGroup[0].id
    }
    panoSceneData.value = data.vrPanoramaScene.filter((item: { groupId: any }) => item.groupId == groupId)
  }

  //设置网页标题
  document.title = vrPanorama?.value.title;
  
  //计算顶部字幕滚动的秒数
  if (panoSceneData.value[panoSceneSelectIndex.value]?.showCaptions) {
    const captionsLength = panoSceneData.value[panoSceneSelectIndex.value]?.captions?.length;
    const second = Math.max(30, 10 + captionsLength / 5);
    noticeTextStyle.value = {'animation-duration': second + 's'};
  }
  

  setLogo()

  initMusic()
  panoInfoState.setPanoData(panoramaData.value)

  nextTick(() => {
    initPanoramaViewer()
  })
}

/**
 * 获取logo
 */
async function setLogo() {
  systemTmLogo.value = localTMLogoUrl
  if (customLogoConfig.value.logoType === 'DEFAULT_LOGO') {
    //无底的logo
    let logoRes = await getOneByTypeLogoApi('DEFAULT_LOGO')
    systemTmLogo.value = logoRes
  }

  //有底的logo
  let logoYDRes = await getOneByTypeLogoApi('DEFAULT_LOGO_YD')
  systemYDLogo.value = logoYDRes || localYDLogoUrl
}
//初始化bgm begin

function initMusic() {
  //销毁当前实例
  if (innerAudioContext) {
    try {
      innerAudioContext.pause()
      innerAudioContext = null
    } catch (e) {
      console.log('bgm error')
    }
  }
  const sceneData = panoSceneData.value[panoSceneSelectIndex.value]
  if (sceneData && sceneData.audio) {
    innerAudioContext = new Audio(sceneData.audio);
    innerAudioContext.autoplay = sceneData.audioAutoPlay;
    innerAudioContext.loop = sceneData.audioLoopPlay
    isWithMusic.value = true

    if (innerAudioContext && innerAudioContext.paused) {
      innerAudioContext.play() //没有就播放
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
  } else {
    isWithMusic.value = false
  }
}

document.addEventListener('click', function (event) {
  //没有播放则点击任何一处无事件地方都进播放
  if (innerAudioContext && innerAudioContext.paused && innerAudioContext.src) {
    innerAudioContext.play()
  }
})

//初始化bgm end

/**
 * 分组点击|场景跳转
 * @param item  分组
 * @param index  下标
 * @param type 类型 1分组点击
 */
function handleGroupClick(item: object, index: number) {
  let scenes = vrPanoramaScene.value
  let groups = vrPanoramaGroup.value[index]
  if (item.level == 1) {
    if (panoFirstGroupSelectIndex.value == index) {
      return
    }
    panoFirstGroupSelectIndex.value = index
    panoTwoGroupSelectIndex.value = 0
    childrenGroups.value = vrPanoramaGroup.value[index].children
    if (childrenGroups.value.length > 0) {
      let groupId = childrenGroups.value[0].id
      panoSceneData.value = scenes.filter((item: { groupId: any }) => item.groupId == groupId)
    } else {
      let groupId = groups.id
      panoSceneData.value = scenes.filter((item: { groupId: any }) => item.groupId == groupId)
    }
  } else {
    if (panoTwoGroupSelectIndex.value == index) {
      return
    }
    panoTwoGroupSelectIndex.value = index
    if (childrenGroups.value.length > 0) {
      let groupId = childrenGroups.value[index].id
      panoSceneData.value = scenes.filter((item: { groupId: any }) => item.groupId == groupId)
    } else {
      panoSceneData.value = []
    }
  }

  //处理全景业务
  panoSceneSelectIndex.value = 0
  
  restViewer()
  initMusic()
}

/**
 * 查询分组
 * @param id 分组ID
 */
function findGroupById(groupId: number | string) {
  
  let foundGroup: any = null;
  let firstIndex = -1;
  let twoIndex = -1;
  const panoGroups = vrPanoramaGroup.value;
  
  for (let i = 0; i < panoGroups.length; i++) {
    const group = panoGroups[i];
    if (group.id === groupId) {
      foundGroup = group;
      firstIndex = i;
      break;
    }
    if (group.children) {
      for (let j = 0; j < group.children.length; j++) {
        const childGroup = group.children[j];
        if (childGroup.id === groupId) {
          foundGroup = childGroup;
          twoIndex = j;
          firstIndex = i;
          break;
        }
      }
    }
  }

  return {foundGroup, firstIndex, twoIndex};
}

//场景图点击事件
function handleSceneClick(item: { sceneImage: string }, index: number) {
  if (panoSceneSelectIndex.value == index) {
    return
  }
  panoSceneSelectIndex.value = index
  viewerDestroy()
  initPanoramaViewer()
  initMusic()
}

/**
 * 查询场景下标
 * @param groupId 分组ID
 * @param sceneId 场景ID
 */
function findSceneIndexByGroupAndScene(groupId: any, sceneId: string | number) {
  const scenes = vrPanoramaScene.value.filter((item: { groupId: any }) => item.groupId == groupId);
  const sceneIndex = scenes.findIndex(item => sceneId === sceneId);
  return sceneIndex;
}

/**
 * 查询场景
 * @param groupId 分组ID
 */
 function findSceneByGroupId(groupId: any) {
  const scenes = vrPanoramaScene.value.filter((item: { groupId: any }) => item.groupId == groupId);
  return scenes;
}

/**
 * 通过场景ID跳转到指定场景
 * @param jumpSceneId 场景ID
 */
function jumpSceneBySceneId(jumpSceneId:string | number) {
  if (!jumpSceneId) {
    return;
  }
  let jumpSceneIndex = panoSceneData.value.findIndex(scene => scene.id == jumpSceneId)
  
  if(jumpSceneIndex >= 0) {
    const jumpScene = panoSceneData.value[jumpSceneIndex];
    handleSceneClick(jumpScene, jumpSceneIndex);
    return;
  }

  const jumpScene = vrPanoramaScene.value.find(scene => scene.id == jumpSceneId)
  const group = findGroupById(jumpScene.groupId);

  if (!group) {
    return;
  }
  panoFirstGroupSelectIndex.value = group.firstIndex;
  panoTwoGroupSelectIndex.value = group.twoIndex;
  panoSceneData.value = findSceneByGroupId(group.foundGroup.id);
  panoSceneSelectIndex.value = findSceneIndexByGroupAndScene(group.foundGroup.id, jumpSceneId);
  childrenGroups.value = vrPanoramaGroup.value[group.firstIndex].children;
  restViewer()
  initMusic()
}

//点击分享类型
function handleShareMobileChoose(type: string) {
  shareMobileChooseType.value = type
}

function ModalComponentClose() {
  showModalComponent.value = false;
}

function videoClose() {
  videoShow.value = false;
}

async function generateQRCode() {
  const qrCodeCanvas = document.createElement('canvas')
  qrCodeCanvas.width = 240
  qrCodeCanvas.height = 240
  // 生成二维码到新的canvas元素
  await QRCode.toCanvas(qrCodeCanvas, panoLink.value)
  // 在二维码中间添加logo
  const ctx = qrCodeCanvas.getContext('2d')
  const logo = new Image()
  // "anonymous" 解决跨域问题
  logo.crossOrigin = 'anonymous'
  //logo.src = 'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/6667cb4f1c671670969db80b.jpg?x-image-process=style/style-200'
  logo.src = systemYDLogo.value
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
  let copyData = panoLink.value
  if (type == 'CODE') {
    copyData = panoIframeLink.value
  }
  
  copyText(copyData);
}

// 图标点击事件  begin
function handleLogoOperation() {
  let logoOpertion = customLogoConfig.value
  if (logoOpertion.logoClickOperation === 'OPEN_LINK') {
    handleOpenLink(logoOpertion.linkOpenType, logoOpertion.link);
  }
}

/**
 * 链接跳转
 * @param type 链接打开类型
 * @param link 跳转地址
 */
function handleOpenLink(type: string, link: string) {
  if (type === LinkOpenType.NEW_WINDOW) {
    window.open(link, '_blank')
  } else if (type === LinkOpenType.THIS_WINDOW) {
    window.open(link, '_self')
  } else if (type === LinkOpenType.POPUP_WINDOW) {
    console.log('弹出层打开链接')
  }
}

function handleFullScreenClick() {
  if (!document.fullscreenElement) {
    enterFullScreen()
  } else {
    exitFullScreen()
  }
}

function enterFullScreen() {
  let element = document.documentElement
  if (element.requestFullscreen) {
    element.requestFullscreen()
  } else if (element.mozRequestFullScreen) {
    /* Firefox */
    element.mozRequestFullScreen()
  } else if (element.webkitRequestFullscreen) {
    /* Chrome, Safari & Opera */
    element.webkitRequestFullscreen()
  } else if (element.msRequestFullscreen) {
    /* IE/Edge */
    element.msRequestFullscreen()
  }
}
function exitFullScreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen()
  } else if (document.mozCancelFullScreen) {
    /* Firefox */
    document.mozCancelFullScreen()
  } else if (document.webkitExitFullscreen) {
    /* Chrome, Safari and Opera */
    document.webkitExitFullscreen()
  } else if (document.msExitFullscreen) {
    /* IE/Edge */
    document.msExitFullscreen()
  }
}

function handleMusicClick() {
  if (musicIsPlay.value) {
    innerAudioContext.pause()
  } else {
    innerAudioContext.play()
  }
}

function handleVrModeClick() {
  createMessage.info('VR模式开发中');
}

function handleViewpointClick() {
  createMessage.info('视角切换开发中');
}

async function handleGyroscopeClick() {
  const isSupported = await gyroscopePlugin.value.isSupported();
  if (!isSupported) {
    createMessage.info('您的环境不支持陀螺仪');
    return;
  }
  
  if(gyroscopeStatus.value) {
    gyroscopePlugin.value.stop();
    gyroscopeStatus.value = false;
  } else {
    gyroscopePlugin.value.start();
    gyroscopeStatus.value = true;
  }
}

function handleShowSceneClick() {
  showSceneSelect.value = showSceneSelect.value ? false : true
}

async function handleLikeClick() {
  const result = await vrPanoLikeApi(recordId.value)
  if (result.code === 200) {
    createMessage.success('点赞成功')
    likeCount.value = likeCount.value + 1
  } else {
    createMessage.error('点赞失败')
  }
}

function handleMessageClick() {
  createMessage.info('留言开发中')
}

/**
 * 内容弹窗
 */
function handleShowContentClick(type: string) {
  modalComponentPopup.modalType = type;
  showModalComponent.value = showModalComponent.value ? false : true
  if (type === ModalOpenType.INTRODUCTION) {
    modalComponentPopup.title = '简介';
    modalComponentPopup.content = vrPanorama.value.introduction;
  }  else if (type === ModalOpenType.SHARE_WORKS) {
    modalComponentPopup.title = '分享作品'
    generateQRCode();
  } else if (type === ModalOpenType.MARKER_TEXT) {
    modalComponentPopup.title = currHotMarker.value.title;
    modalComponentPopup.content = currHotMarker.value.popContent;
  } else if (type === ModalOpenType.MARKER_ARTICLE) {
    modalComponentPopup.title = currHotMarker.value.articleTitle;
    modalComponentPopup.content = currHotMarker.value.popContent;
  }
}

// 图标点击事件  end

// 全景图展示 begin

let isInitPano = true;
let animatedValues = {
  pitch: { start: -Math.PI / 2, end: 0 },
  yaw: { start: Math.PI / 2, end: 0 },
  zoom: { start: 0, end: 50 },
  maxFov: { start: 90, end: 90 },
  fisheye: { start: 2, end: 0 },
  autostartDelay: null,
};

let panoValues = { ...animatedValues };

function intro(pitch: number, yaw: number) {
  new utils.Animation({
    properties: {
      ...panoValues,
      pitch: { start: panoValues.pitch.start, end: pitch },
      yaw: { start: panoValues.yaw.start, end: yaw },
    },
    duration: 2000,
    easing: 'inOutQuad',
    onTick: (properties) => {
      viewer.setOptions({
        fisheye: properties.fisheye,
        maxFov: properties.maxFov,
      });
      viewer.rotate({ yaw: properties.yaw, pitch: properties.pitch });
      viewer.zoom(properties.zoom);
    },
  }).then(() => {
    isInitPano = false;
    panoValues = panoSceneData.value[panoSceneSelectIndex.value];
  });
}

function initPanoramaViewer() {
  let sceneInfo = null;
  if (panoSceneData.value.length > 0) {
    sceneInfo = panoSceneData.value[panoSceneSelectIndex.value];
  }

  if (!sceneInfo) {
    // createMessage.error('获取场景信息失败');
    viewer = null;
    return;
  }

  //获取图片的前缀和名称
  const lastSlashIndex = sceneInfo.sceneImage.lastIndexOf('/');
  const panoCutBase = sceneInfo.sceneImage.slice(0, lastSlashIndex);
  const panoBaseImage = sceneInfo.sceneImage.slice(lastSlashIndex, sceneInfo.sceneImage.length);
  
  viewer = new Viewer({
    container: document.querySelector('#panoramaViewer'),
    adapter: [
      EquirectangularTilesAdapter,
      {
        baseBlur: true,
    }],
    panorama: {
      width: sceneInfo.width,
      cols: sceneInfo.fileCols,
      rows: sceneInfo.fileRows,
      baseUrl: `${panoCutBase}${panoBaseImage}`,
      tileUrl: (col: any, row: any) => {
        return `${panoCutBase}/piece_${row}_${col}.jpg`;
      },
    },
    // panorama: 'https://test-gm-b2b.obs.cn-south-1.myhuaweicloud.com/vr/666eea2aa17940a71ec36ee8.jpg',
    // caption: 'Parc national du Mercantour <b>&copy; Damien Sorel</b>',
    defaultPitch: sceneInfo.defaultPitch,
    defaultYaw: sceneInfo.defaultYaw,
    defaultZoomLvl: sceneInfo.defaultZoomLvl,
    maxFov: sceneInfo.maxFov,
    minFov: sceneInfo.minFov,
    moveSpeed: 1.5,
    zoomSpeed: 1.5,
    fisheye: false,
    touchmoveTwoFingers: false,
    mousewheelCtrlKey: false, //无需ctrl + 鼠标滚动缩放
    navbar: false,
    mousemove: true,
    loadingImg: localTMLogoUrl,
    loadingTxt: '加载中...',
    lang: {
      loadError: '无法加载全景图',
      webglError: '您的浏览器似乎不支持WebGL',
    },
    plugins: [
      GyroscopePlugin,
      StereoPlugin,
      [
        AutorotatePlugin,
        {
          autostartDelay: 5000,
          autorotatePitch: '1deg',
          autorotateSpeed: '0.5rpm',
        },
      ],
      [
        MarkersPlugin,
        {
          markers: [
            
          ],
        },
      ],
    ],
  })
  markersPlugin.value = viewer.getPlugin(MarkersPlugin);
  autorotate.value = viewer.getPlugin(AutorotatePlugin);
  gyroscopePlugin.value = viewer.getPlugin(GyroscopePlugin);
  panoramaEventListener()
}
function panoramaEventListener() {
  //双击时缩放到光标位置。
  viewer.addEventListener('dblclick', ({ data }) => {
    viewer.animate({
      yaw: data.yaw,
      pitch: data.pitch,
      zoom: 100,
      speed: 1000,
    })
  })

  //当全景图像已经加载并且观看者准备好执行第一次渲染时触发一次。
  viewer.addEventListener(
    'ready',
    () => {
      setTimeout(() => {
        if (isInitPano) {
          // intro(panoValues.pitch.end, panoValues.pitch.end);
        }
        //如果是自动加载陀螺仪
        if(vrPanoramaSetting.value.gyroscopeSwitch && isMobile()) {
          handleGyroscopeClick();
        }
      }, 1000);
      initSceneHotMarker();
      
    },
    { once: true },
  );

  //点击热点标记
  markersPlugin.value.addEventListener('select-marker', ({ marker }) => {
    let currentMarker = markersPlugin.value.getCurrentMarker();
    currHotMarker.value = currentMarker.config.data.mk;
    handerHotMarkerOperate();
  });
}

/**
 * 点击热点标记事件
 */
function handerHotMarkerOperate() {
  const marker = currHotMarker.value;
  if (marker.markerType === MarkerType.SCENE_CHANGE) {
    jumpSceneBySceneId(marker.jumpSceneId);
  } else if (marker.markerType === MarkerType.PRE_SCENE) {
    if (panoSceneData.value.length == 0) {
      return;
    }
    if (panoSceneSelectIndex.value == 0) {
      return;
    }
    panoSceneSelectIndex.value = panoSceneSelectIndex.value - 1;
    restViewer();
  } else if (marker.markerType === MarkerType.NEXT_SCENE) {
    if (panoSceneSelectIndex.value + 1 == panoSceneData.value.length) {
      return;
    }
    panoSceneSelectIndex.value = panoSceneSelectIndex.value + 1;
    restViewer();
  } else if (marker.markerType === MarkerType.LINK) {
    handleOpenLink(marker.linkOpenMethod, marker.link);
  } else if (marker.markerType === MarkerType.PHONE) {
    window.location.href = 'tel://' + marker.telephone;
  } else if (marker.markerType === MarkerType.TEXT) {
    handleShowContentClick(ModalOpenType.MARKER_TEXT);
  } else if (marker.markerType === MarkerType.ARTICLE) {
    handleShowContentClick(ModalOpenType.MARKER_ARTICLE);
  } else if (marker.markerType === MarkerType.VIDEO) {
    if(!marker.videoUrl) {
      createMessage.error('视频不存在');
      return;
    }
    videoShow.value = true;
  } else if(marker.markerType === MarkerType.MESSAGE_INQUIRY) {
    // router.push({ name: 'panoMessage', query: { panoId: recordId.value } });
    const { href } = router.resolve({
      name: 'panoMessage',
      query: { panoId: recordId.value }
    });
    window.open(href, '_blank');
  }
}

function ModalComponentClosePhone() {
  showModalPhone.value = false;
}

/**
 * 初始化场景热点标记
 */
function initSceneHotMarker() {
  const markers = panoSceneData.value[panoSceneSelectIndex.value]?.markers;
  markers.forEach((item: Object) => {
    const mk = setMarker(item);
    markersPlugin.value.addMarker(mk);
    if (!item.showTitle) {
      markersPlugin.value.hideMarkerTooltip(item.elementId);
    } else {
      markersPlugin.value.showMarkerTooltip(item.elementId);
    }
  });
}

/**
 * 设置热点标记
 * @param currMarker 热点标记
 */
function setMarker(currMarker: Object) {
  let mk = {
    id: currMarker.elementId,
    position: {
      yaw: currMarker.yaw,
      pitch: currMarker.pitch,
    },
    // image: currMarker.markerWayValue,
    size: { width: currMarker.width, height: currMarker.height },
    anchor: 'center center',
    tooltip: {
      content: currMarker.showTitle ? currMarker.title : null,
      position: 'top center',
    },
    // style: {
    //   backgroundColor: 'rgba(1, 0, 0, 0.5)',
    //   border: '1px solid rgb(250 100 0)'
    // },
    scale: {
      //最小缩放比例，最大缩放比例 根据缩放级别和/或水平角度偏移配置标记的缩放。这旨在在用户缩放和移动时给标记的大小一种自然的感觉。
      zoom: [currMarker.scale / 100, 1],
    },
    visible: currMarker.visible,
    data: {
      generated: true,
      mk: currMarker,
    },
  };

  //自定义dom
  let pasterDiv = null;
  if (MarkerWay.IMAGE_LAYER === currMarker.markerWay || MarkerWay.VIDEO_LAYER === currMarker.markerWay) {
    pasterDiv = createCustomiDom(currMarker);
  }

  if (currMarker.markerWay == MarkerWay.SYSTEM_ICON || currMarker.markerWay == MarkerWay.IMAGE) {
    mk.image = currMarker.markerWayValue;
  } else if (currMarker.markerWay == MarkerWay.TEXT) {
    mk.html = '<div>' + currMarker.markerWayValue + '</div>';
  } else if (currMarker.markerWay == MarkerWay.VIDEO) {
    mk.videoLayer = currMarker.markerWayValue || 'xgy.mp4';
  } else if (currMarker.markerWay == MarkerWay.IMAGE_LAYER) {
    mk.elementLayer = pasterDiv;
  } else if (currMarker.markerWay == MarkerWay.VIDEO_LAYER) {
    mk.elementLayer = pasterDiv;
  } else if (currMarker.markerWay == MarkerWay.ELEMENT_LAYER) {
    mk.elementLayer = pasterDiv;
  }

  return mk;
}

/**
 * 自定义dom
 * @param currMarker 热点对象
 * @returns 贴片div
 */
function createCustomiDom(currMarker) {
  //自定义dom
  let pasterDiv = document.createElement('div');

  pasterDiv.style.width = currMarker.width + 'px';
  pasterDiv.style.height = currMarker.height + 'px';
  // pasterDiv.style.aspectRatio =  `${16/9}`;
  pasterDiv.style.border = 'none';
  pasterDiv.style.transform = `scale(${currMarker.scale / 100})`;

  if (MarkerWay.IMAGE_LAYER === currMarker.markerWay) {
    // 创建图片元素
    const img = document.createElement('img');
    img.src = currMarker.markerWayValue;
    img.style.width = '100%';
    img.style.height = '100%';
    pasterDiv.appendChild(img);
  } else if (MarkerWay.VIDEO_LAYER === currMarker.markerWay) {
    if (!currMarker.markerWayValue?.endsWith('.mp4')) {
      const img = document.createElement('img');
      img.src = currMarker.markerWayValue;
      img.style.width = '100%';
      img.style.height = '100%';
      pasterDiv.appendChild(img);
    } else {
      const video = document.createElement('video');
      video.src = currMarker.markerWayValue;
      video.style.width = '100%';
      video.style.height = '100%';
      video.autoplay = currMarker.pasterAutoPlay;
      video.loop = currMarker.pasterLoopPlay;
      video.style.objectFit = 'fill';
      // video.controls = true;
      // video.controlsList='nofullscreen nodownload'
      pasterDiv.appendChild(video);
    }
  }

  return pasterDiv;
}

function viewerDestroy() {
  if (viewer) {
    viewer.destroy()
  }
}
/**
 * 重置全景
 */
function restViewer() {
  viewerDestroy()
  initPanoramaViewer()
}
// 全景图展示 end
</script>
<style scoped lang="scss">
@import './css/pano.scss';

:global(.ant-modal-content){
  padding: 0 !important;
}

</style>
