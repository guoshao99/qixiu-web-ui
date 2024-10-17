import type { VrPanoramaApiResult } from './model/VrPanoramaModel'
import request from '@/utils/request'

enum Api {
  REST = '/api/v1/vrPano',
}

/**
 * 全景详情
 */
export const vrPanoViewApi = (id: number | string) => {
  return request.get(`${Api.REST}/view/${id}`)
}

/**
 * 点赞
 */
export const vrPanoLikeApi = (id: number | string) => {
  return request.post(`${Api.REST}/view/like/${id}`, null,{isOriginalData: true})
}

/**
 * 首页精选全景
 */
export const vrPanoSiftWorkApi = () => {
  return request.get<VrPanoramaApiResult>(`${Api.REST}/view/siftWork`)
}
