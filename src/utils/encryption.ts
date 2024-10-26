import CryptoJS from 'crypto-js';

//和后端一致
const secretKey = CryptoJS.enc.Utf8.parse('appkey1234567890');
const secretIv = CryptoJS.enc.Utf8.parse('iv123456789guoaa');

// 解密方法
export function decrypt(content: string) {
	return CryptoJS.AES.decrypt(content, secretKey, {
	    mode: CryptoJS.mode.CBC,
	    iv: secretIv,
	    padding: CryptoJS.pad.Pkcs7
	}).toString(CryptoJS.enc.Utf8);
}
 
// 加密方法
export function encrypt(content: string) {
	const newContent = CryptoJS.enc.Utf8.parse(content);
	return CryptoJS.AES.encrypt(newContent, secretKey, {
	  mode: CryptoJS.mode.CBC,
	  iv: secretIv,
	  padding: CryptoJS.pad.Pkcs7
	}).toString();
}

