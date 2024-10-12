
export interface LoginForm {

    account: string;

    password: string;

    code: string;
  
}

export interface RegForm {

    phone: string;

    password: string;

    confirmPassword: string;

    code: string;
  
}

export type LoginApiResult = {
  
    tokenName: string;

    accessToken: string;

    refreshToken: string;

    expireIn: string;
  
  };
  