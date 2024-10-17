<!--
 * @Descripttion: 
 * @Author: guoshao
 * @link：https://blog.csdn.net/qq_34523482/article/details/140058675
 * @Date: 2024-07-26 17:18:53
 * @LastEditTime: 2024-08-14 10:50:32
 * @LastEditors: guoshao
 * @contact info(联系微信|电话): 18175760278
-->
<template>
  <!-- 顶部全局组件 -->
  <Header></Header>
    <!-- 路由组件区域 -->
  <div class="x-content">
    <!-- 展示路由组件的区域 -->
    <div class="mess-form">
      <a-form
        :model="formState"
        ref="messageFormRef"
        name="basic"
        :label-col="{ span: 4 }"
        :wrapper-col="{ span: 14 }"
        autocomplete="off"
        @finish="onFinish"
      >
        <a-input type="hidden" v-model:value="formState.busId" />

        <a-form-item
          label="组织类型"
          name="userType"
          :rules="[{ required: true, message: '请选择组织类型!' }]"
        >
          <a-radio-group v-model:value="formState.userType">
            <a-radio value="COMPANY">公司</a-radio>
            <a-radio value="PERSONAL">个人</a-radio>
          </a-radio-group>
        </a-form-item>

        <a-form-item
          label="姓名全称"
          name="fullName"
          :rules="[{ required: true, message: '请输入姓名全称!' }]"
        >
          <a-input v-model:value="formState.fullName" size="large" :maxlength="20" allowClear showCount placeholder="请输入姓名全称" />
        </a-form-item>

        <a-form-item
          label="性别"
          name="gender"
        >
          <a-radio-group v-model:value="formState.gender" placeholder="请选择性别">
            <a-radio :value="1">男</a-radio>
            <a-radio :value="2">女</a-radio>
          </a-radio-group>
        </a-form-item>

        <a-form-item
          label="联系电话"
          name="contactNumber"
          :rules="[{ required: true, message: '请输入联系电话!' }]"
        >
          <a-input v-model:value="formState.contactNumber" size="large" :maxlength="50" allowClear showCount  placeholder="请输入联系电话" />
        </a-form-item>

        <a-form-item
          label="邮箱"
          name="email"
        >
          <!-- <a-input v-model:value="formState.email" size="large" :maxlength="100" allowClear showCount placeholder="请输入邮箱" /> -->
          <a-mentions v-model:value="formState.email" split="" :options="emailOptions"
          style="height: 40px;" placeholder="请输入邮箱"></a-mentions>
        </a-form-item>

        <a-form-item
          v-if="formState.userType === 'COMPANY'"
          label="公司名称"
          name="companyName"
          :rules="[{ required: true, message: '请输入公司名称!' }]"
        >
          <a-input v-model:value="formState.companyName" size="large" :maxlength="100" allowClear showCount  placeholder="请输入公司名称" />
        </a-form-item>

        <a-form-item
          label="内容"
          name="content"
          :rules="[{ required: true, message: '请输入内容!' }]"
        >
          <a-textarea v-model:value="formState.content" size="large" :maxlength="4000" allowClear showCount :rows="6" placeholder="请输入内容" />
        </a-form-item>

        <a-form-item
          label="网址"
          name="website"
        >
          <a-input v-model:value="formState.website" size="large" :maxlength="500" allowClear showCount  placeholder="http://" />
        </a-form-item>

        <a-form-item :wrapper-col="wrapperCol">
          <a-button size="large" @click.prevent="backPanoView">返 回</a-button>
          <a-button type="primary" class="ml-2" size="large" html-type="submit">立 即 提 交</a-button>
        </a-form-item>
      </a-form>

    </div>
  </div>
  <Footer></Footer>
</template>

<script lang="ts" setup>
import { ref, h, onMounted } from 'vue';
import { useMessage } from '@/hooks/web/useMessage'
import {  VrPanoMessageInsertOrUpdateForm } from '@/api/pano/model/VrPanoMessageModel';
import {  insertVrPanoMessageApi } from '@/api/pano/VrPanoMessageApi';
import { emailOptions } from '@/utils/common';
import Footer from '@/components/Layout/Footer/index.vue';
import Header from '@/components/Layout/Header/index.vue';
import { FormInstance } from 'ant-design-vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const route = useRoute();

const { createMessage } = useMessage();

const panoId = route.query.panoId;

onMounted(() => {
  // if(!panoId) {
  //   createMessage.error('参数错误');
  //   router.go(-1);
  // }
});

const messageFormRef = ref<FormInstance>();
const wrapperCol = ref({ offset: 4, span: 16 })

const formState = reactive<VrPanoMessageInsertOrUpdateForm>({
  content: '',
  email: '',
  contactNumber: '',
  userType: 'COMPANY',
  companyName: '',
  fullName: '',
  gender: 1,
  busId: `${panoId}`,
  website: '',
});

const onFinish = async (values: any) => {
  if(!panoId) {
    createMessage.error('参数错误');
    return;
  }
  formState.busId = `${panoId}`;
  const result = await insertVrPanoMessageApi(formState)
  if (result) {
    messageFormRef.value?.resetFields()
    createMessage.success('提交成功')
  } else {
    createMessage.error('提交失败')
  }
};

const backPanoView = () =>{
  router.go(-1);
}
</script>

<style lang="less" scoped>

.mess-form{
  padding: 20px;
  background: #fff;
}

@media screen and (max-width:1000px) {
  .x-content {
    max-width: 100%;
    min-height: 820px;
  }
}

</style>
