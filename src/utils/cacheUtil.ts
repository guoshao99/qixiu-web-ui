
import { Local, Cookie } from '@/utils/cache/storage';

const isDev = process.env.NODE_ENV === 'development'

const suffix = '_dev';

// 全局
const UUID = 'appuuid';
const AUTHORIZATION = 'Authorization';


// Token
const ACCESS_TOKEN = isDev ? 'accessToken' + suffix : 'accessToken';
const REFRESH_TOKEN = isDev ? 'refreshToken' + suffix : 'refreshToken';
const EXPIRE_IN = isDev ? 'expireIn' + suffix : 'expireIn';
const TOKEN_NAME = isDev ? 'tokenName' + suffix : 'tokenName';

// User
const USER_INFO = isDev ? 'userInfo' + suffix : 'userInfo';
const HAS_LOGIN = isDev ? 'hasLogin' + suffix : 'hasLogin';

function setUuid(val: string) {
    Cookie.set(UUID, val);
}

function getUuid() {
    return Cookie.get(UUID);
}


function setHasLogin(val: boolean) {
    return Local.setItem(HAS_LOGIN, val);
}

function getHasLogin() {
    return Local.getItem(HAS_LOGIN);
}

function removeHasLogin() {
    return Local.removeItem(HAS_LOGIN);
}

function setExpireIn(val: number | null) {
    return Local.setItem(EXPIRE_IN, val);
}

function getExpireIn() {
    return Local.getItem(EXPIRE_IN);
}

function removeExpireIn() {
    return Local.removeItem(EXPIRE_IN);
}

// 写入accessToken
function setAccessToken(val: string) {
    Local.setItem(ACCESS_TOKEN, val);
}
// 获取accessToken
function getAccessToken() {
    return Local.getItem(ACCESS_TOKEN);
}
// 删除token
function removeAccessToken() {
    Local.removeItem(ACCESS_TOKEN)
}

// 写入刷新token
function setRefreshToken(val: string) {
    Local.setItem(REFRESH_TOKEN, val)
}
// 获取刷新token
function getRefreshToken() {
    return Local.getItem(REFRESH_TOKEN)
}
// 删除token
function removeRefreshToken() {
    Local.removeItem(REFRESH_TOKEN)
}

// 写入用户信息
function setUserInfo(val: any) {
    Local.setItem(USER_INFO, val)
}
// 获取用户信息
function getUserInfo() {
    return Local.getItem(USER_INFO)
}

function removeUserInfo() {
    Local.removeItem(USER_INFO)
}

export default {
    UUID,
    setUuid,
    getUuid,
    setHasLogin,
    getHasLogin,
    removeHasLogin,
    setExpireIn,
    getExpireIn,
    removeExpireIn,
    setAccessToken,
    getAccessToken,
    removeAccessToken,
    setRefreshToken,
    getRefreshToken,
    removeRefreshToken,
    setUserInfo,
    getUserInfo,
    removeUserInfo
}
