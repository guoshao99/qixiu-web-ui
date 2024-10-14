<template>
  <div class="top">
    <div class="content">
      <div class="left" @click="goHome">
        <img src="../../../assets/logo.png" alt="星光云">
        <p>星光云VR全景平台</p>
      </div>
      <div class="right" v-if="userState.getHasLogin">
        <img :src="userInfo.avatarUrl" alt="用户头像">
      </div>
      <div class="right" v-else>
        <!-- <p class="help">帮助中心</p> -->
        <p class="login x-cursor-p">
          <span @click="jumpLogin">登录</span>
          /
          <span @click="jumpRegister">注册</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lan="ts">
import { useRouter } from 'vue-router';
import { AccountBus } from '@/enums/AccountEnum'
import { useUserState } from '@/store/modules/user'
import { storeToRefs } from 'pinia';

const userState = useUserState()

const userInfo = userState.getCacheUser;

const props = defineProps({
  showLogin: {
    type: Boolean,
    default: true,
  }
});

let $router = useRouter();
const goHome = () => {
  $router.push({ path: '/index' });
}

const jumpLogin = () => {
  $router.push({ name: 'webLogin', query: { type: AccountBus.LOGIN } });
}

const jumpRegister = () => {
  $router.push({ name: 'webLogin', query: { type: AccountBus.REGISTER } });
}

</script>

<style scoped lang="less">
.top {
  // 固定
  position: fixed;
  z-index: 999;
  width: 100%;
  height: 70px;
  background-color: #fff;
  display: flex;
  justify-content: center;

  .content {
    width: 1200px;
    height: 70px;
    background: white;
    display: flex;
    justify-content: space-between;

    .left {
      display: flex;
      justify-content: center;
      align-items: center;

      img {
        width: 50px;
        margin-right: 10px;
        cursor: pointer;
      }

      p {
        font-size: 20px;
        // color: #55a6f3;
      }
    }

    .right {
      display: flex;
      align-items: center;
      font-size: 14px;
      // color: #bbb;

      .help {
        margin-right: 10px;
      }

      img {
        width: 40px;
        margin-right: 10px;
        cursor: pointer;
      }
    }
  }
}
</style>