
var storage = {

    setItem(key: string, value: any) {
        // value 分为两种
        // 1.基础类型
        // 2.复杂类型
        if (typeof value === 'object') {
            value = JSON.stringify(value)
        }
        localStorage.setItem(key, value)
    },
    getItem(key: string) {
        try {
            const data = localStorage.getItem(key)
            return data != null ? JSON.parse(data) : null
        } catch (err) {
            return null
        }
    },
    removeItem(key: string) {
        localStorage.removeItem(key);
    },
    removeAllItem () {
        localStorage.clear();
    }

}

export default storage;