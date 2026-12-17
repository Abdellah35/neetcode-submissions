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
        let chars = Array.from(str, (ch) => ch.charCodeAt(0) - 97);
        for (let char of chars) {
            array[char]++;
        }

        return array.reduce((res, code) => res + "#" + code, "");
    }
}
