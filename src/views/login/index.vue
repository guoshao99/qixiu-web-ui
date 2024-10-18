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
  <div class="login-container">
    <div class="Box">
      <a-form class="xgy-form" 
        ref="loginFormRef"
        :model="loginForm"
        name="basicLogin"
        @finish="handleLogin"
        v-if="AccountBus.LOGIN === busType">
        <h3>账户登录</h3>
        
        <a-form-item
            name="account"
            :rules="[{ required: true, message: '请输入手机号/邮箱/账号!' }]"
          >
          <a-input v-model:value="loginForm.account" :maxlength="30" placeholder="请输入手机号/邮箱/账号" />
        </a-form-item>

        <a-form-item
            name="password"
            :rules="[{ required: true, message: '请输入密码!' }]"
          >
          <a-input type="password" v-model:value="loginForm.password" autocomplete="off" :maxlength="20" placeholder="请输入密码" />
        </a-form-item>

        <!-- <a-form-item
            name="code"
            :rules="[{ required: true, message: '请输入验证码!' }]"
          >
          <div class="yzmBox">
            <a-input v-model:value="loginForm.code" :maxlength="6" placeholder="请输入验证码" />
            <button class="btn">发送</button>
          </div>
        </a-form-item> -->

        <a-form-item>
          <a-button type="primary" class="loginBtn" size="large" html-type="submit">登 录</a-button>
        </a-form-item>
        
        <div class="no">
          没有账户？<span class="entry"
          @click="handleSwitchBus(AccountBus.REGISTER)">账户注册</span>
        </div>
      </a-form>

      <a-form class="xgy-form" 
        ref="regFormRef"
        :model="regForm"
        :rules="regRules"
        name="basicReg"
        @finish="handleRegUser"
        v-if="AccountBus.REGISTER === busType">
        <h3>账户注册</h3>
        
        <a-form-item
            name="phone"
          >
          <a-input v-model:value="regForm.phone"  :maxlength="11" placeholder="请输入手机号" />
        </a-form-item>

        <a-form-item
            name="password"
          >
          <a-input type="password" v-model:value="regForm.password" autocomplete="off" :maxlength="20" placeholder="请输入密码" />
        </a-form-item>

        <a-form-item
            name="confirmPassword"
          >
          <a-input type="password" v-model:value="regForm.confirmPassword" autocomplete="off" :maxlength="20" placeholder="请再次输入密码" />
        </a-form-item>

        <a-form-item
            name="code"
          >
          <div class="yzmBox">
            <a-input v-model:value="regForm.code" :maxlength="6" placeholder="请输入验证码" />
            <button class="btn" @click.prevent="handleSendSms" v-if="!isRunning">发 送</button>
            <button class="btn disable" :disabled="true" v-else>
              {{ remainingTime }}秒后可重新获取
            </button>
          </div>
        </a-form-item>

        <a-form-item>
          <a-button type="primary" class="loginBtn" :disabled="isClickLogin" size="large" html-type="submit">注 册</a-button>
        </a-form-item>
        
        <div class="no">
          已有账号？<span class="entry"
          @click="handleSwitchBus(AccountBus.LOGIN)">账户登陆</span>
        </div>
      </a-form>

      <!-- <form class="xgy-form" v-if="AccountBus.REGISTER === busType">
        <h3>账户注册</h3>
        
        <div class="xgy-inp">
          <input type="text" placeholder="请输入手机号">
        </div>
        <div class="xgy-inp">
          <input type="password" placeholder="请输入密码">
        </div>
        <div class="xgy-inp">
          <input type="password" placeholder="请再次输入密码">
        </div>
        
        <div class="xgy-inp yzmBox">
          <input type="text" placeholder="请输入验证码">
          <button class="btn">发送</button>
        </div>

        <button class="loginBtn" @click.prevent="handleRegUser">注 册</button>
        
        <div class="no">
          已有账号？<span style="text-decoration: underline;cursor: pointer;" 
          @click="handleSwitchBus(AccountBus.LOGIN)">账户登陆</span>
        </div>
      </form> -->

    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { useMessage } from '@/hooks/web/useMessage'
import { AccountBus, LoginMode } from '@/enums/AccountEnum'
import { FormInstance } from 'ant-design-vue';
import { LoginForm, RegForm } from '@/api/login/model/LoginModel';
import { register } from '@/api/login/LoginApi';
import { Verification } from '@/enums/VerificationEnum';
import { sendSms } from '@/api/sms/SmsApi';
import { validateMobile, validatePassword } from '@/utils/utils'
import { Rule } from 'ant-design-vue/es/form';
import { useUserState } from '@/store/modules/user'
import { whetherNavigate } from '@/utils/common'
import { useRouter } from 'vue-router';

const userState = useUserState()
const router = useRouter();

const route = useRoute();

const { createMessage } = useMessage();

const busType = ref(route.query.type || AccountBus.LOGIN);

const isClickLogin = ref(false);
const countDownTime = ref(60);
const isRunning = ref(false);
const remainingTime = ref(0);
let timer: number | undefined;

const loginFormRef = ref<FormInstance>();
const regFormRef = ref<FormInstance>();

const loginForm = reactive<LoginForm>({
  account: '',
  password: '',
  code: '',
  loginMode: LoginMode.PASSWORD,
});

const regForm = reactive<RegForm>({
  phone: '',
  password: '',
  confirmPassword: '',
  code: '',
});

const validatePhone = async (_rule: Rule, value: string) => {
  if (value === '') {
    return Promise.reject('请输入手机号');
  }
  if(!validateMobile(value)) {
    return Promise.reject('手机号格式不正确');
  }
  if (regForm.phone !== '') {
    // regFormRef.value.validateFields('phone');
  }
  return Promise.resolve();
};


const validatePass = async (_rule: Rule, value: string) => {
  if (value === '') {
    return Promise.reject('请输入密码');
  }else if(!validatePassword(value)) {
    return Promise.reject('密码长度最少8位,且需要有字母加数字');
  }
  return Promise.resolve();
};

const validatePassUniformity = async (_rule: Rule, value: string) => {
  if (value === '') {
    return Promise.reject('请再次输入密码');
  } else if(regForm.password !== regForm.confirmPassword) {
    return Promise.reject('密码不一致,请重新输入');
  }
  return Promise.resolve();
};


const regRules: Record<string, Rule[]> = {
  phone: [{ required: true, validator: validatePhone, trigger: 'change' }],
  password: [{ required: true, validator: validatePass, trigger: 'change' }],
  confirmPassword: [{ validator: validatePassUniformity, trigger: 'change' }],
  code: [{ required: true, message: '请输入验证码', trigger: 'change' }],
};


const handleLogin = async () => {

  if(isClickLogin.value) {
    return;
  }

  isClickLogin.value = true;

  setTimeout(() => {
    isClickLogin.value = false;
  }, 1000);
  
  await userState.login(loginForm);
  createMessage.success('登录成功');

  loginFormRef.value?.resetFields();
  
  setTimeout(() => {
    isClickLogin.value = false;
    whetherNavigate(router);
  }, 1000);
};


const handleSendSms = async () => {
  // regFormRef.value?.validate();
  if(!regForm.phone) {
    createMessage.error('请输入手机号');
    return;
  }
  if(!validateMobile(regForm.phone)) {
    createMessage.error('手机号格式不正确');
    return;
  }
  await sendSms({verificationEnums: Verification.REGISTER, mobile: regForm.phone});
  createMessage.success('发送成功')
  startTimer();

}

const startTimer = () => {
  remainingTime.value = countDownTime.value;
  isRunning.value = true;

  timer = setInterval(() => {
    if (remainingTime.value > 0) {
      remainingTime.value--;
    } else {
      clearInterval(timer);
      isRunning.value = false;
    }
  }, 1000);
};

const handleRegUser = async () => {
  const data = await register(regForm);
  if(data) {
    createMessage.success('注册成功');
    busType.value = AccountBus.LOGIN;
  } else {
    createMessage.error('注册失败');
  }
};

const handleSwitchBus = async (val:string) => {
  busType.value = val;
  loginFormRef.value?.resetFields();
  regFormRef.value?.resetFields();

  isRunning.value = false;
  remainingTime.value = 0;
  clearInterval(timer);
};

</script>

<style lang="less" scoped>
.login-container {
  height: 100vh;
  background: url("https://images.pexels.com/photos/290595/pexels-photo-290595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1") no-repeat;
  background-size: cover;
}

.Box {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 360px;
  // height: 400px;
  display: flex;
  background: #ffffff;
  padding: 30px;
  border-radius: 10px;
}

.xgy-form{
  width: 100%;
}

.left {
  position: relative;
  width: 45%;
  height: 100%;
  background: url("https://img0.baidu.com/it/u=4234357226,4114415663&fm=253&fmt=auto&app=138&f=PNG?w=900&h=462") no-repeat;
  background-size: cover;
}

.right {
  position: relative;
  width: 55%;
  height: 100%;
  background-color: rgba(255, 255, 255, 1);
}

.centerBox {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80%;
  text-align: center;
}

.left img {
  width: 50px;
  height: 50px;
  margin-bottom: 5px;
}

.left p {
  font-size: 14px;
  color: #fff;
}

.left h4 {
  font-size: 18px;
  color: #fff;
  margin-bottom: 10px;
}

.right form {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 80%;
  text-align: center;
}

h3 {
  margin-bottom: 20px;
}

.xgy-inp{
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  position: relative;
  margin-top: 15px;
}

input {
  width: 100%;
  height: 40px;
  border: 2px solid rgb(239, 239, 239);
  background-color: transparent;
  padding-left: 10px;
  color: #000000;
  margin-bottom: 15px;
  outline: none;
  line-height: 18px;
  border-radius: 0px;
  font-size: 14px;
  
}

.a-pass {
  height: 40px;
  border-radius: 0px
}

.loginBtn {
  width: 100%;
  height: 40px;
  // line-height: 40px;
  text-align: center;
  font-size: 15px;
  color: #fff;
  background-color: rgb(0, 85, 255);
  outline: none;
  border: none;
  margin-top: 10px;
  border-radius: 10px;
}

.loginBtn:hover {
  cursor: pointer;
  background-color: rgb(0, 85, 255);
}

.no {
  cursor: pointer;
  margin-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #828282;
  .entry{
    text-decoration: underline;
    cursor: pointer;
    color: rgb(0, 85, 255);
  }
}

.yzmBox {
  display: flex;
  justify-content: flex-start;
}

.yzmBox input {
  width: 70%;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.yzmBox .btn {
  cursor: pointer;
  width: 30%;
  background-color: rgb(40, 110, 250);
  color: #ffffff;
  height: 40px;
  outline: none;
  border: 1px solid rgb(40, 110, 250);
  font-size: 12px;
  margin-left: 2%;
  margin-bottom: 14px;
  border-radius: 5px;
}

.yzmBox .disable{
  background-color: #828282;
  border: 1px solid #828282;
}
</style>
