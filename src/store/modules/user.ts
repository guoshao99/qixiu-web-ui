import { defineStore, acceptHMRUpdate } from 'pinia'
import { store } from '@/store';
import { Local} from '@/utils/cache/storage';
import { Token, User } from '@/enums/CacheKeyEnum';
import { userLogin } from '@/api/login/LoginApi';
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
      return this.tokenInfo.accessToken || Local.getItem(Token.accessToken)
    },
    getRefreshToken(): string {
      return this.tokenInfo.refreshToken || Local.getItem(Token.refreshToken)
    },
    getCacheUser(state): object {
      console.log(state.userInfo)
      if (state.userInfo) return state.userInfo
      else 
      return Local.getItem(User.USER_INFO)
    },
    getHasLogin(): boolean {
      return Local.getItem(User.HAS_LOGIN)
    }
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
      Local.setItem(Token.accessToken, tokenObj.accessToken)
      Local.setItem(Token.refreshToken, tokenObj.refreshToken)
      Local.setItem(Token.tokenName, tokenObj.tokenName)
      Local.setItem(Token.expireIn, tokenObj.expireIn)
    },
    setUserInfo(userInfo: object) {
      this.userInfo = userInfo;
      console.log(userInfo)
      Local.setItem(User.USER_INFO, userInfo)
      Local.setItem(User.HAS_LOGIN, true);
    },
    resetUserInfo() {
      this.$reset()
      Local.clear()
      Local.removeItem(Token.accessToken)
      Local.removeItem(Token.refreshToken)
      Local.removeItem(User.USER_INFO)
      Local.setItem(User.HAS_LOGIN, false);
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
      // if (this.tokenInfo.accessToken) {
      //   await UserApi.logout()
      // }
      // this.resetUserInfo()
      // Local.setItem(User.HAS_LOGIN, false);
      // toLogin()
    },
  },
})

// Need to be used outside the setup
export function useUserStoreWithOut() {
  return useUserState(store);
}
