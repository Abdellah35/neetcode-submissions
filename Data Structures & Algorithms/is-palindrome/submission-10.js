class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        if (s == null) return true;
        s = s.toLowerCase().replace(/[^a-z0-9]/g, "");
        let r = s.length - 1;
        for (let l = 0; l < s.length; l++) {
            if (s[l] != s[r-l]) {
                return false;
            }
        }

        return true;
    }
}
