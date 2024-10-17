import request from '@/utils/request'
import { ApiRest } from '@/enums/ApiEnum'
import { CarouselModule } from '@/enums/ScEnum';

/**
 * 首页轮播图
 */
export const ScHomeBannerApi = () => {
  return ScCarouselgetByModuleApi(CarouselModule.HOME_BANNER);
}

/**
 * 根据模块获取
 */
export const ScCarouselgetByModuleApi = (module: string) => {
  return request.get(`${ApiRest.REST_V1}/sc/carousel/${module}`)
}

/**
 * 根据多个模块获取
 * @param modules = { modules : 'A,B,C'}
 */
export const ScCarouselgetByModulesApi = (modules: any) => {
  return request.get(`${ApiRest.REST_V1}/sc/carousel/modules`, modules)
}