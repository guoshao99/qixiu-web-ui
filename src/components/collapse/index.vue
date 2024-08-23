<template>
  <a-collapse v-model:activeKey="activeKey"
              accordion
              @change="handleChange">
    <a-collapse-panel v-for="(item,index) in panels"
                      :header="item"
                      :key="index.toString()">
      <slot></slot>
    </a-collapse-panel>
  </a-collapse>
</template>
<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  props: {
    panels: {
      type: Array,
      default: () => [],
    },
  },

  setup(props, { emit }) {
    const activeKey = ref([]);

    const handleChange = (e: any) => {
      emit('change', e);
    };

    return {
      activeKey,
      handleChange,
    };
  },
});
</script>

<style lang="less" scoped>
.ant-collapse {
  :deep(.ant-collapse-header) {
    color: #000000;
  }
}
</style>>