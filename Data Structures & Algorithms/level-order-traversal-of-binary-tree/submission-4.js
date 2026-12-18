/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[][]}
     */
    levelOrder(root) {
        if (root == null) return [];

        let res = [];
        let q = [];
        q.push(root);
        while (q.length > 0) {
            let level = [];
            let size = q.length;
            for (let i = 0; i < size; i++) {
                let node = q.shift();
                if (node.left != null) {
                    q.push(node.left);
                }
                if (node.right != null) {
                    q.push(node.right);
                }
                level.push(node.val)
            }
            res.push(level)
        }

        return res;
    }
}
