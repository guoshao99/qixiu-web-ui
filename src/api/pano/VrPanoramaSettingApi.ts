import request from '@/utils/request'

enum Api {
  REST = '/api/v1/vrPano',
}

/**
 * 检查密码是否开启
 */
export const checkPasswordSwitchApi = (panoramaId: number | string) => {
  return request.get(`${Api.REST}/setting/checkPasswordSwitch/${panoramaId}`)
}

/**
 * 验证密码
 */
export const validPasswordApi = (panoramaId: number | string, password: string | null) => {
  return request.get(`${Api.REST}/setting/validPassword/${panoramaId}?password=${password}` )
}
