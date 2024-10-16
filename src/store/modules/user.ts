import { defineStore, acceptHMRUpdate } from 'pinia'
import { store } from '@/store';
import { Local} from '@/utils/cache/storage';
import cache from '@/utils/cacheUtil';
import { userLogin, logout } from '@/api/login/LoginApi';
import { getMemberInfo } from '@/api/user/UserApi';
import { LoginForm } from '@/api/login/model/LoginModel';

interface UserState {
  tokenInfo: {
    accessToken: string,
    refreshToken: string,
    expireIn: number | null,
    tokenName: string
  }
  userInfo: object | null
}
// 第一个参数是应用程序中 store 的唯一 id
// 第二个参数是对象，存放state、getters、actions
export const useUserState = defineStore('user', {
  state: (): UserState => ({
    tokenInfo: {
      accessToken: '',
      refreshToken: '',
      expireIn: null,
      tokenName: ''
    },
    userInfo: null
  }),
  getters: {
    getToken(): string {
      return this.tokenInfo.accessToken || cache.getAccessToken()
    },
    getRefreshToken(): string {
      return this.tokenInfo.refreshToken || cache.getRefreshToken()
    },
    getCacheUser(state): object {
      if (state.userInfo) return state.userInfo
      else 
      return cache.getUserInfo()
    },
  },
  actions: {
    /**
     * 设置token
     */
    setToken(tokenObj: {accessToken: '',
      refreshToken: '',
      expireIn: null,
      tokenName: ''}) {
      this.tokenInfo = tokenObj
      cache.setAccessToken(tokenObj.accessToken)
      cache.setRefreshToken(tokenObj.refreshToken)
      cache.setExpireIn(tokenObj.expireIn)
      cache.setHasLogin(true);
    },
    setUserInfo(userInfo: object) {
      this.userInfo = userInfo;
      cache.setUserInfo(userInfo);
    },
    resetUserInfo() {
      this.$reset();
      Local.clear();
      cache.removeAccessToken();
      cache.removeRefreshToken();
      cache.removeUserInfo();
      cache.removeHasLogin();
      cache.removeExpireIn();
    },
    // 登录
    async login(loginForm: LoginForm) {
      // 账号密码登录
      const data = await userLogin(loginForm)
      const { accessToken, refreshToken, tokenName, expireIn  } = data
  
      this.setToken({ accessToken, refreshToken, tokenName, expireIn });
      // 获取用户信息
      const info = await getMemberInfo()
      this.setUserInfo(info)
      return info
    },

    async logout() {
      if (this.tokenInfo.accessToken) {
        await logout()
      }
      this.resetUserInfo()
    },
  },
})

// Need to be used outside the setup
export function useUserStoreWithOut() {
  return useUserState(store);
}
