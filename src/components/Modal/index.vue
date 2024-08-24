以下是在现有模态框组件基础上增加遮罩层并实现点击遮罩层关闭模态框的方法：

```html
<template>
  <!-- <div v-if="showModal"> -->
    <div class="modal-container" :style="{ zIndex: zIndex }" v-if="showModal">
      <div class="modal-overlay" v-show="mask" @click="onModalContainerClick"></div>
      <div class="modal" :class="[modalPositionClass]" :style="mergedStyle">
        <div class="modal-header">
          <span>{{ modalTitle }}</span>
          <img v-if="closable"
            @click="closeModal"
            src="../../assets/images/common/close.png"
            mode="scaleToFill"
            class="modal-close"
          />
        </div>
        <hr class="modal-hr" />
        <!-- 弹出层的内容区域 -->
        <div class="modal-content">
          <!-- 这里显示外部传入的内容 -->
          <slot></slot>
        </div>
        <div v-if="showButtons">
          <hr class="modal-hr" />
          <div class="modal-buttons">
            <button
              class="cancel-button"
              @click="cancelModal"
              :disabled="cancelDisabled"
            >
              {{ cancelButtonText || '取消' }}
            </button>
            <button
              class="confirm-button"
              @click="confirmModal"
              :disabled="confirmDisabled"
            >
              {{ confirmButtonText || '确定' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  <!-- </div> -->
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const emit = defineEmits(['close', 'cancel', 'confirm']);

const props = defineProps({
  show: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    default: '标题',
  },
  position: {
    type: String,
    default: 'center',
    validator: (value: string) => ['top', 'center', 'bottom'].includes(value),
  },
  width: {
    type: String,
    default: '60%',
  },
  height: {
    type: String,
    default: '',
  },
  showButtons: {
    type: Boolean,
    default: true,
  },
  cancelDisabled: {
    type: Boolean,
    default: false,
  },
  confirmDisabled: {
    type: Boolean,
    default: false,
  },
  cancelButtonText: {
    type: String,
    default: '',
  },
  confirmButtonText: {
    type: String,
    default: '',
  },
  maskClosable: {
    type: Boolean,
    default: false,
  },
  closable: {
    type: Boolean,
    default: true,
  },
  zIndex: {
    type: Number,
    default: 1000,
  },
  modalStyle: {
    type: Object,
    default: {},
  },
  mask: {
    type: Boolean,
    default: true,
  }
});

const showModal = ref(props.show);
const modalTitle = ref(props.title);
const modalPosition = ref(props.position);

watch(
  () => props.show,
  (n) => {
    showModal.value = n;
  }
);

watch(
  () => props.position,
  (n) => {
    modalPosition.value = n;
    modalPositionClass.value = getModalPositionClass();
  }
);

const closeModal = () => {
  showModal.value = false;
  emit('close');
};

const cancelModal = () => {
  showModal.value = false;
  emit('cancel');
};

const confirmModal = () => {
  showModal.value = false;
  emit('confirm');
};

const getModalPositionClass = () => {
  if (modalPosition.value === 'top') {
    return 'modal-top';
  } else if (modalPosition.value === 'bottom') {
    return 'modal-bottom';
  } else {
    return 'modal-center';
  }
};

const modalPositionClass = ref(getModalPositionClass());

const onModalContainerClick = (event: Event) => {
  if (props.maskClosable && event.target.classList.contains('modal-overlay')) {
    closeModal();
  }
};

const mergedStyle = computed(() => ({
  width: props.width,
  height: props.height,
 ...props.modalStyle,
}));
</script>

<style lang="less" scoped>
.modal-container {
  z-index: 1000;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-overlay {
  z-index: 999;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.3);
}

.modal {
  z-index: 1001;
  background-color: white;
  width: 60%;
  padding: 20px;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
  color: black;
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

.modal-close {
  width: 20px;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
}

.cancel-button {
  background-color: gray;
  color: white;
  border: none;
  padding: 5px 10px;
  margin-right: 10px;
}

.confirm-button {
  background-color: blue;
  color: white;
  border: none;
  padding: 5px 10px;
}

.cancel-button {
  border-radius: 5px;
  background-color: #c4c4c4;
  color: white;
  border: none;
  padding: 5px 20px;
  margin-right: 10px;
  width: 90px;
  height: 35px;
}

.confirm-button {
  border-radius: 5px;
  background-color: blue;
  color: white;
  border: none;
  padding: 5px 20px;
  width: 90px;
  height: 35px;
}
</style>
```