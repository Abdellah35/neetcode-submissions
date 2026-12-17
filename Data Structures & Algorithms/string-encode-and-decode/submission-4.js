class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let enc = "";
        for (let str of strs) {
            enc += str.length + "#" + str;
        }

        return enc;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let dec = [];
        let i = 0;
        while (i < str.length) {
            const sep = str.indexOf('#', i);
            const size = str.slice(i, sep);
            const start = i + size.length + 1;
            const end =  start + Number(size);
            dec.push(str.slice(start, end));
            i = end;
        }
        return dec;
    }
}
