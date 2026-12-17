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
        if (this.keyStore.has(key)) {
            let items = this.keyStore.get(key);
            let i = items.length - 1;
            while (i >= 0 && items[i][0] > timestamp) {
                i--;
            }
            return (i >= 0) ? items[i][1] : "";
        } else {
            return "";
        }
    }
}
