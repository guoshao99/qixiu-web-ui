import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { useMessage } from '@/hooks/web/useMessage'
import { ResultEnum } from '@/enums/httpEnum';
import { MessageType } from '@/enums/messageMode';
import { checkStatus } from './checkStatus';
import router from '@/router';
import { globalData } from '@/setting/global';
import { v4 as uuidv4} from 'uuid';
import cache from '@/utils/cacheUtil';
import { decrypt, encrypt} from '@/utils/encryption';
import JSONBig from 'json-bigint';

const urlPrefix = globalData.urlPrefix;

axios.defaults.timeout = Number(import.meta.env.VITE_APP_AXIOS_TIME_OUT) || 5000;
axios.defaults.withCredentials = false;
axios.defaults.headers.common["Content-Type"] = "application/json;charset=UTF-8";

// let config = {
//   baseURL: globalData.apiUrl,
//   timeout: 5 * 60 * 1000,
//   withCredentials: true,
//   Headers: {
//     'Content-Type': 'application/json'
//   },
// };

const { createMessage, createErrorModal, createSuccessModal } = useMessage();

const http = axios.create();

// 拦截器
http.interceptors.request.use((config: AxiosRequestConfig) => {
    // 请求数据前的拦截处理
    if (!config.baseURL) {
      config.url = `${urlPrefix}${config.url}`
    }

    const accessToken = cache.getAccessToken()
    if(accessToken) {
      config.headers['Authorization'] = accessToken;
    }

    let uuid = cache.getUuid()
    if (!uuid) {
      uuid = uuidv4();
      cache.setUuid(uuid);
    }
    config.headers[cache.UUID] = uuid;
    
    // if (config.method === 'post' || config.method === 'put') {
    //   config.data = encrypt(JSON.stringify(config.data))
    // }

    return config;
  },
  (error: AxiosError) => {
    // 请求前检验失败
    return Promise.reject(error);
  }
);


// 响应处理器
http.interceptors.response.use(
  (response: AxiosResponse) => {
    /*
    请求响应的统一处理
    2xx | 3xx 4xx 5xx
    */
    if (!response) {
      throw new Error('请求错误');
    }

    let decData = null;
    //如果开启加解密则需要解密
    if(globalData.isEncrypt && response.data.result) {
      // decData = JSON.parse(decrypt(response.data.result));
      decData = JSONBig.parse(decrypt(response.data.result));
      console.log(decData)
      if (response.config.isOriginalData) {
        return decData;
      } else {
        response.data = decData;
      }
    }

    // 自定义属性：isOriginalData 不进行任何处理，直接返回
    // 用于页面代码可能需要直接获取code，data，message这些信息时开启
    if (response.config.isOriginalData) {
      return response.data;
    }

    const { code, data, msg } = response.data;
    const status = response.status;

    checkStatus(status, msg, MessageType.MESSAGE);

    switch (code) {
      case ResultEnum.OK:
        // 200 OK，直接返回结果
        return data;
      default:
        // 其他所有错误, 必须要有msg
        if (msg) {
          createMessage.error(msg);
          Promise.reject(new Error(msg));
        }
        break;
    }
    
    console.log("非正常响应: ", response);
    // 非成功返回正确响应的处理
    // 可以统一处理
    return Promise.reject(response);
  },
  (error: AxiosError) => {
    console.log("非正常响应2: ", error);

    // 请求超时的处理
    if (error.code === "ECONNABORTED" && error.message.includes("timeout")) {
      return console.error("请求超时: ", error.message);
    } 

    const { msg } = error?.response?.data;
    checkStatus(error?.response?.status, msg, MessageType.MESSAGE);

    return Promise.reject(error);
  }
);


/**
 * 请求方法-GET
 * @param url 
 * @param param 
 * @param config 
 * @returns 
 */
export function get<T>(
  url: string,
  param?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> {
  console.log("param: ", param);
  return http.get(url, { params: { ...param }, ...config })
}

/**
 * 请求方法-POST
 * @param url 
 * @param data 
 * @param config 
 * @returns 
 */
export function post<T>(
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> {
  return http.post(url, data, config);
}

/**
 * 请求方法-PUT
 * @param url 
 * @param data 
 * @param config 
 * @returns 
 */
export function put<T>(
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> {
  return http.put(url, data, config);
}

/**
 * 自定义请求方法-delete, 可以有返回
 * 实质: 使用 post 来替代 delete
 * @param url 
 * @param config 
 * @returns 
 */
export function remove<T>(
  url: string,
  data?: Record<string, any>,
  config?: AxiosRequestConfig
): Promise<T> {
  return http.post(url, data, config);
}

/**
 * 请求方法-delete
 * @param url
 * @param params
 * @param config
 * @returns
 */
export function _delete(
  url: string,
  config?: AxiosRequestConfig
): Promise<void> {
  return http.delete(url, config);
}

export default http;