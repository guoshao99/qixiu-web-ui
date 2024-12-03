
/**
 * 标记方式
 */
export enum MarkerWay {
  SYSTEM_ICON = 'SYSTEM_ICON',
  IMAGE = 'IMAGE',
  TEXT = 'TEXT',
  VIDEO = 'VIDEO',
  IMAGE_LAYER = 'IMAGE_LAYER',
  VIDEO_LAYER = 'VIDEO_LAYER',
  ELEMENT_LAYER = 'ELEMENT_LAYER',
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
  LINK = 'LINK',
  PHONE = 'PHONE',
  TEXT = 'TEXT',
  ARTICLE = 'ARTICLE',
  VIDEO = 'VIDEO',
  MESSAGE_INQUIRY = 'MESSAGE_INQUIRY',
  NO_OPERATE = 'NO_OPERATE',
}

/**
 * 模态框打开类型
 */
export enum ModalOpenType {
  INTRODUCTION = 'INTRODUCTION',
  SHARE_WORKS = 'SHARE_WORKS',
  MARKER_ARTICLE = 'MARKER_ARTICLE',
  MARKER_TEXT = 'MARKER_TEXT',
}