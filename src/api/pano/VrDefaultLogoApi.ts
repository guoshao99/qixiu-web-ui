import request from '@/utils/request'

enum Api {
  REST = '/api/v1/logo',
}

/**
 * 默认logo-获取单个
 */
export const getOneByTypeLogoApi = (type: string) => {
  return request.get(`${Api.REST}/getOneByType/${type}`)
}
