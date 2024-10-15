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
  <nav class="navbar w">
    <div class="logo" @click="goHome">
      <img src="../../../assets/logo.png" alt="星光云">
      <span>星光云</span>
    </div>
    <ul>
      <li><a href="index">首页</a></li>
      <li><a href="#">首页B</a></li>
      <li><a href="#">首页C</a></li>
      <li><a href="#">首页D</a></li>
    </ul>
    <ul class="login">
      <img class="avatar"
        v-if="hasLogin" 
        :src="userInfo.avatarUrl" alt="用户头像">
      <p class="x-cursor-p" v-else>
        <a @click="jumpLogin">登录</a>
        |
        <a @click="jumpRegister">注册</a>
      </p>
    </ul>
    <!-- 手机端 -->
    <div class="hbg">
      <div class="line"></div>
      <div class="line"></div>
      <div class="line"></div>
    </div>
  </nav>
</template>


<script lang="ts" setup>

import { useRouter } from 'vue-router';
import { AccountBus } from '@/enums/AccountEnum'
import { useUserState } from '@/store/modules/user'

const userState = useUserState()
const userInfo = userState.getCacheUser;
const hasLogin = ref(userState.getHasLogin);


const props = defineProps({
  title: {
    type: String,
    default: '',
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


<style lang="less" scoped>
* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}

/* 版心 */
.w {
	width: 1200px;
	margin: 0 auto;
}

/* 导航 */
nav {
	height: 80px;
	background-color: #ffffff;
}


.navbar {
	height: 100%;
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.logo {
	width: 20%;
	height: 50px;
	line-height: 50px;
  img {
    width: 50px;
    height: 50px;
    margin-right: 10px;
  }
}

.logo:hover {
  cursor: pointer;
}

.login {
  width: 10% !important;
  .avatar {
    width: 45px;
    height: 45px;
  }
  a:hover {
    color: blue;
  }
}

.navbar ul {
	width: 70%;
	height: 100%;
}

.navbar ul li {
	list-style: none;
	float: left;
}

.navbar ul li a {
	display: block;
	height: 80px;
	text-decoration: none;
	line-height: 80px;
	padding: 0 10px;
	margin: 0 35px;
	color: #000000;
	text-align: center;
}

.navbar ul li a:hover {
	background-color: #00aaff;
	color: #ffffff;
}

.navbar ul li ol {
	display: none;
	width: 100px;
}

.navbar ul li ol li {
	width: 100px;
	background-color: red !important;
}

.navbar ul li ol li a {
	margin: 0;

}

.navbar ul li a:hover .navbar ul li ol {
	display: block;
}

/* 媒体查询 */
@media screen and (max-width:1600px) {
	.w {
		max-width: 1400px;
	}
}

@media screen and (max-width:1400px) {
	.w {
		max-width: 1200px;
	}
}

@media screen and (max-width:1200px) {
	.w {
		max-width: 1000px;
	}
}

@media screen and (max-width:1000px) {
	.w {
	  max-width: 100%;
	}
}

/* 媒体查询 */
@media screen and (max-width:1000px) {
  .w {
    max-width: 100%;
  }

  .navbar {
    display: block;
  }

  .navbar ul li {
    float: inherit;
  }

  .navbar ul li a {
    display: inline-block;
    color: #fff;
  }

  .navbar {
    width: 100%;
    padding: 0 10px;
  }

  .logo {
    width: 50%;
  }

  .logo h1 {
    font-size: 18px;
  }

  .navbar ul {
    display: none;
    width: 100%;
    height: auto;
    position: absolute;
    z-index: 99;
    top: 50px;
    left: 0;
    background: #000000d1;
    text-align: center;
  }

  .hbg {
    position: absolute;
    top: 10px;
    right: 10px;
  }

  .line {
    width: 25px;
    height: 2.5px;
    margin-top: 5px;
    background-color: #444;
    transition: all .5s;
  }
    /* 三线变成差号  通过js控制整个样式 \
   线影藏掉一根线  把剩下的两根使用旋转 成交叉的样子
   */
  /* .line:nth-child(2){
   display: none;
   }
   .line:nth-child(1){
   transform: translateY(5px) rotate(45deg);
   }
   .line:nth-child(3){
   transform: translateY(-3px) rotate(-45deg);
   }
   */

}
</style>
