import { VrPanoMessageApiResult, VrPanoMessageInsertOrUpdateForm } from './model/VrPanoMessageModel';

import request from '@/utils/request'

enum Api {
  REST = '/api/v1/vr-pano-messages',
}

/**
 * vr全景留言消息-详情
 */
export const retrieveVrPanoMessageApi = (id: string) => {
  return request.get<VrPanoMessageApiResult>(`${Api.REST}/${id}`);
};

/**
 * vr全景留言消息-新增
 */
export const insertVrPanoMessageApi = (insertForm: VrPanoMessageInsertOrUpdateForm) => {
  return request.post<void>(Api.REST, insertForm);
};

/**
 * vr全景留言消息-删除
 */
export const deleteVrPanoMessageApi = (ids: string[]) => {
  return request.delete<void>(Api.REST);
};
