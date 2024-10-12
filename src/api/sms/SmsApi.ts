import request from '@/utils/request'
import { ApiRest } from '@/enums/ApiEnum'

/**
 * 发送验证码
 */
export const sendSms = (params: any) => {
    return request.get(ApiRest.REST_V1 + `/sms/send/${params.verificationEnums}/${params.mobile}`);
}