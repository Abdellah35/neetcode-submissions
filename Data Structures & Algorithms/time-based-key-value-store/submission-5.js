class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        if (this.keyStore.has(key)) {
            this.keyStore.get(key).push([timestamp, value]);
        } else {
            this.keyStore.set(key, [[timestamp, value]]);
        }
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        
        let items = this.keyStore.get(key);
        if (!items) return "";
        let result = "";
        let left = 0, right = items.length - 1;
        while (left <= right) {
            let m = Math.trunc(left + (right - left) / 2);
            if (items[m][0] > timestamp) {
                right = m - 1;
            } else {
                result = items[m][1];
                left = m + 1;
            }
        }
        return result;
    }
}
