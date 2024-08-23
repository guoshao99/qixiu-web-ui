<!--
 * @Descripttion: 
 * @Author: guoshao
@link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @Date: 2024-07-26 17:18:53
 * @LastEditTime: 2024-08-14 10:50:32
 * @LastEditors: guoshao
-->
<template>
  <div>
    <div class="modal-container" v-if="showModal">
      <div class="modal" :class="[modalPositionClass]">
        <div class="modal-header">
          <span>{{ modalTitle }}</span>
          <button @click="closeModal">×</button>
        </div>
        <hr class="modal-hr" />
        <!-- 弹出层的内容区域 -->
        <div class="modal-content">
          <!-- 您的弹出层内容 -->
          <div>asdasdasdasdasdasdasdasdasdasdasdasdasdasd</div> 
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const showModal = ref(true);
const modalTitle = ref('弹出层标题');
const modalPosition = ref('center'); // 可设置为 'top'、'center'、'bottom'

const closeModal = () => {
  showModal.value = false;
};

const getModalPositionClass = () => {
  if (modalPosition.value === 'top') {
    return 'odal-top';
  } else if (modalPosition.value === 'bottom') {
    return 'odal-bottom';
  } else {
    return 'odal-center';
  }
};

const modalPositionClass = ref(getModalPositionClass());
</script>

<style lang="less" scoped>
.modal-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background-color: white;
  width: 80%;
  padding: 20px;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
}

.modal-top {
  align-self: flex-start;
}

.modal-bottom {
  align-self: flex-end;
}

.modal-center {
  align-self: center;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-hr {
  border: none;
  border-top: 1px solid #e0e0e0;
  margin: 10px 0;
}
</style>
