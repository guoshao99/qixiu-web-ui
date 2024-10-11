import { useMessage } from '@/hooks/web/useMessage';

const { createMessage, createErrorModal } = useMessage();
const error = createMessage.error!;

export function checkStatus(
  status: number,
  msg: string,
  errorMessageMode: string
): void {
  let errMessage = '';

  switch (status) {
    case 400:
      error(`${msg}`);
      return;
    case 403:
    case 406:
      // 增加对 406 状态码的处理；弹出后端返回的文案后，直接返回
      error(`${msg}`);
      return;
    // 401: Not logged in
    // Jump to the login page if not logged in, and carry the path of the current page
    // Return to the current page after successful login. This step needs to be operated on the login page.
    case 401:
      errMessage = msg || '请您先登录';
      break;
    // 404请求不存在
    case 404:
      errMessage = '请求不存在';
      break;
    case 405:
      errMessage = '请求异常';
      break;
    case 500:
      // Helio: 如果存在后端返回的文案，则使用；否则用默认文案
      errMessage = msg || '服务器异常';
      break;
    default:
  }

  if (errMessage) {
    if (errorMessageMode === 'modal') {
      createErrorModal({ title: '错误提示', content: errMessage });
    } else if (errorMessageMode === 'message') {
      error({ content: errMessage });
    }
  }
}
