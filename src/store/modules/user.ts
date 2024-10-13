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
  userInfo: {

  }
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
    userInfo: {}
  }),
  getters: {
    getToken(): string {
      return this.tokenInfo.accessToken || Local.getItem(Token.accessToken)
    },
    getRefreshToken(): string {
      return this.tokenInfo.refreshToken || Local.getItem(Token.refreshToken)
    },
    getUserInfo(state: UserState): UserState {
      if (state.userInfo) return { ...state }
      else 
      return Local.getItem(User.USER_INFO)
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
      console.log('token info', tokenObj)
      this.tokenInfo = tokenObj
      Local.setItem(Token.accessToken, tokenObj.accessToken)
      Local.setItem(Token.refreshToken, tokenObj.refreshToken)
      Local.setItem(Token.tokenName, tokenObj.tokenName)
      Local.setItem(Token.expireIn, tokenObj.expireIn)
    },
    setUserInfo(userInfo: object) {
      this.userInfo = userInfo;
      Local.setItem(User.USER_INFO, userInfo)
    },
    resetUserInfo() {
      this.$reset()
      Local.clear()
      Local.removeItem(Token.accessToken)
      Local.removeItem(Token.refreshToken)
      Local.removeItem(User.USER_INFO)
    },
    // 登录
    async login(loginForm: LoginForm) {
      // 账号密码登录
      const data = await userLogin(loginForm)
      const { accessToken, refreshToken, tokenName, expireIn  } = data
  
      this.setToken({ accessToken, refreshToken, tokenName, expireIn });
      console.log(this.getToken)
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
      // storage.setHasLogout(true)
      // toLogin()
    },
  },
})

// Need to be used outside the setup
export function useUserStoreWithOut() {
  return useUserState(store);
}
