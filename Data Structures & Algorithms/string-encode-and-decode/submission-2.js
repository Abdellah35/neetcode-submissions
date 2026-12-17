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

        while (str != "") {
            let size = str.split("#")[0];
            let window = size.length + 1 + Number(size);
            dec.push(str.slice(size.length + 1, window))   
            str = str.slice(window, str.length + 1);
        }
        return dec;
    }
}
