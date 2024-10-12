import Cookies from "js-cookie";

function remove(key: any, options = {}) {
    Cookies.remove(key, options);
}

function setCookie(key: any, value: any, options = {}) {
    Cookies.set(key, value, { ...options, ...options });
}

function getCookie(key: any) {
    return Cookies.get(key);
}


export default {
    remove,
    setCookie,
    getCookie
};