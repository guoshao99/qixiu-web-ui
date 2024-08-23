/**
 * @model vr全景
 */

/*
 ---- RESPONSE ----
 */

/**
 * vr全景-通用响应体
 */
export type VrPanoramaApiResult = {
  /**
   * 主键ID
   */
  id: string
  /**
   * 作品标题
   */
  title: string

  /**
   * 作品对内标题
   */
  internalTitle: string

  /**
   * 作品封面
   */
  cover: string

  /**
   * 作品分类
   */
  categoryId: string

  /**
   * 作品关键词
   */
  keyword: string

  /**
   * 作品简介
   */
  introduction: string

  /**
   * 访问量
   */
  pageView: string

  /**
   * 点赞量
   */
  likeCount: string

  /**
   * 作者昵称
   */
  author: string

  /**
   * 作者头像
   */
  authorAvatar: string

  /**
   * 封面图
   */
  coverImage: string
}
