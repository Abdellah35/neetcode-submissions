class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        if (s == null) return true;
        s = s.toLowerCase().replace(/[^a-z0-9]/g, "");
        return [...s].reverse().join("") === s;
    }
}
