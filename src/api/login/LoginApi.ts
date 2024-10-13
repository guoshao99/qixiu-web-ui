import request from '@/utils/request'
import { LoginApiResult, LoginForm, RegForm } from './model/LoginModel';

enum Api {
  REST = '/api/v1',
}

/**
 * 账号密码登录 | 验证码登录
 */
export const userLogin = (loginForm: LoginForm) => {
    return request.post<void>(Api.REST + `/auth/login`, loginForm);
}

/**
 * 账号密码登录 | 验证码登录
 */
export const register = (regForm: RegForm) => {
  return request.post<void>(Api.REST + `/auth/register`, regForm);
}

