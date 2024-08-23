import { defineStore, acceptHMRUpdate } from 'pinia'
import { store } from '@/store';

interface PanoInfoState {
  panoData: object
}
// 第一个参数是应用程序中 store 的唯一 id
// 第二个参数是对象，存放state、getters、actions
export const usePanoInfoState = defineStore('pano', {
  state: (): PanoInfoState => ({
    panoData: {},
  }),
  getters: {
    getPanoData(): object {
      return this.panoData || {}
    },
  },
  actions: {
    /**
     * 设置全景数据
     * @param partial 全景数据包
     */
    setPanoData(partial: Partial<PanoInfoState>) {
      // this.$patch(partial)
      this.panoData = partial
    },
  },
})

// Need to be used outside the setup
export function usePanoramaStoreWithOut() {
  return usePanoInfoState(store);
}
