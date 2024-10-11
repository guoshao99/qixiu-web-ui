/**
 * @model vr全景留言消息
 */

/*
 ---- REQUEST ----
 */

/**
 * vr全景留言消息-新增/编辑请求体
 */
export interface VrPanoMessageInsertOrUpdateForm {

  /**
   * 消息内容
   */
  content: string;

  /**
   * 邮箱
   */
  email: string;

  /**
   * 联系电话
   */
  contactNumber: string;

  /**
   * 用户类型
   */
  userType: string;

  /**
   * 公司名称
   */
  companyName: string;

  /**
   * 全名
   */
  fullName: string;

  /**
   * 性别
   */
  gender: number | null;

  /**
   * 业务ID
   */
  busId: string | number |null;

  /**
   * 网址
   */
  website: string;

}

/*
 ---- RESPONSE ----
 */

/**
 * vr全景留言消息-通用响应体
 */
export type VrPanoMessageApiResult = VrPanoMessageInsertOrUpdateForm & {
  /**
   * 主键ID
   */
  id: string;

  /**
   * 创建时刻
   */
  createdAt: string;

  /**
   * 更新时刻
   */
  updatedAt: string;
};
