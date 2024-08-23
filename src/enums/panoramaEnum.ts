
/**
 * 标记方式
 */
export enum MarkerWay {
  SYSTEM_ICON = 'SYSTEM_ICON',
  IMAGE = 'IMAGE',
  TEXT = 'TEXT',
  VIDEO = 'VIDEO',
}

/**
 * 链接打开方式
 */
export enum LinkOpenType {
  NEW_WINDOW = 'NEW_WINDOW',
  THIS_WINDOW = 'THIS_WINDOW',
  POPUP_WINDOW = 'POPUP_WINDOW',
}

/**
 * 热点类型
 * 同minix/common.ts 文件中数组一致
 */
export enum MarkerType {
  SCENE_CHANGE = 'SCENE_CHANGE',
  PRE_SCENE = 'PRE_SCENE',
  NEXT_SCENE = 'NEXT_SCENE',
  HYPER_LINK = 'HYPER_LINK',
  PHONE = 'PHONE',
  TEXT = 'TEXT',
  ARTICLE = 'ARTICLE',
  VIDEO = 'VIDEO',
  NO_OPERATE = 'NO_OPERATE',
}
