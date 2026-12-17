class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let countMap = new Map();
        nums.forEach((num) => countMap.set(num, (countMap.get(num) ?? 0) + 1));
        let sorted = Array.from(countMap.entries()).sort((a, b) => b[1] - a[1]).slice(0, k);
        let res = sorted.map((entry) => entry[0])

        return res;
    }
}
