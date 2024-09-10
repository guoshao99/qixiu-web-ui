import request from '@/utils/request'

enum Api {
  REST = '/api/v1/album',
}

/**
 * 画册详情
 */
export const albumViewApi = (id: number | string) => {
  return request.get(`${Api.REST}/detail/${id}`)
}

/**
 * 画册点赞
 */
export const albumLikeApi = (id: number | string) => {
  return request.post(`${Api.REST}/like/${id}`, null,{isOriginalData: true})
}
