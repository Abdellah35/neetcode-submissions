class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if (s == null || s.length == 0) return 0;
        let l = 0;
        let maxWindow = 1;
        let set = new Set();

        for (let r = 0; r < s.length; r++) {
            while (set.has(s[r]) && l < r) {
                set.delete(s[l++]);
            }
            set.add(s[r]);
            maxWindow = Math.max(maxWindow, r - l + 1);
        }

        return maxWindow;
    }
}
