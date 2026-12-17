class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let map = new Map();

        for (let str of strs) {
            const key = this.constructKey(str);
            if (map.has(key)) {
                map.get(key).push(str);
            } else {
                map.set(key, [str]);
            }
        }

        return Array.from(map.values())
    }

    constructKey(str) {
        let array = Array.from({length: 26}, () => 0);

        for (let ch of str) {
            const code = ch.charCodeAt(0) - 97;
            if (code >= 0 && code < 26) {
                array[code]++;
            }
        }

        return array.join("#");
    }
}
