<!--
 * @Descripttion: 
 * @Author: guoshao
@link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @Date: 2024-07-26 17:18:53
 * @LastEditTime: 2024-08-14 10:50:32
 * @LastEditors: guoshao
 * @contact info(联系微信|电话): 18175760278
-->
<template>
  <div style="height: 100%;">
    <button @click="openModal" style="width: 50px;">打开模态框</button>
    <ModalComponent
      :show="showModal"
      :title="modalTitle"
      :position="modalPosition"
      :width="modalWidth"
      :showButtons="true"
      :cancelDisabled="true"
      :confirmDisabled="false"
      :maskClosable="true"
      containerClass="aaa"
      :mask="true"
      :zIndex="100"
      :modalStyle = "{ borderBottomRightRadius: '0px', borderBottomLeftRadius: '0px'}"
      @close="ModalComponentClose"
    >
    这是自定义的弹出层内容，可以是任何 HTML 结构。
    </ModalComponent>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import ModalComponent from '@/components/Modal/index.vue';
// const components = {
//   ModalComponent,
// };

const showModal = ref(false);
const modalTitle = ref('自定义弹出层标题');
const modalPosition = ref('center');
const modalWidth = ref('90%');

function openModal() {
  showModal.value = true;
}

function ModalComponentClose() {
  showModal.value = false;
  console.log(333)
}
</script>

<style lang="less" scoped>
.aaa {
  background-color: aqua !important;
  // border-top-left-radius: //左上角 
  // border-top-right-radius: //右上角 
  // border-bottom-right-radius: //右下角 
  // border-bottom-left-radius: //左下角 
}

</style>
