
import request from '@/utils/request'
import { ApiRest } from '@/enums/ApiEnum'

/**
 * 获取用户信息
 */
export const getMemberInfo = () => {
    return request.get(ApiRest.REST_V1 + `/member/info`);
}