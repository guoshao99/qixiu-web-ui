
import Cookies from 'js-cookie';

/**
 * localStorage 浏览器永久缓存
 */
export const Local = {

    setKey(key: string) {
		return `XGY:${key}`;
	},
    setItem(key: string, val: any) {
        localStorage.setItem(Local.setKey(key), JSON.stringify(val));
    },
    getItem(key: string) {
        let json = <string>window.localStorage.getItem(Local.setKey(key));
		return JSON.parse(json);
    },
    removeItem(key: string) {
        localStorage.removeItem(Local.setKey(key));
    },
    clear () {
        localStorage.clear();
    }

}


/**
 * sessionStorage 浏览器临时缓存
 */
export const Session = {
	// 设置临时缓存
	setItem<T>(key: string, val: T) {
		sessionStorage.setItem(Local.setKey(key), JSON.stringify(val));
	},
	// 获取临时缓存
	getItem(key: string) {
		let json = <string>sessionStorage.getItem(Local.setKey(key));
		return JSON.parse(json);
	},
	// 移除临时缓存
	removeItem(key: string) {
		sessionStorage.removeItem(Local.setKey(key));
	},
	// 移除全部临时缓存
	clear() {
		sessionStorage.clear();
	},
};


/**
 * Cookie 浏览器临时缓存
 */
export const Cookie = {
	// 设置临时缓存
	set<T>(key: any, value: any, options = {}) {
        Cookies.set(key, value, { ...options });
	},
	// 获取临时缓存
	get(key: string) {
		return Cookies.get(key);
	},
	// 移除临时缓存
	remove(key: string, options = {}) {
		Cookies.remove(key, options);
	},
};
