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
        let q = new CustQueue();
        q.enqueue(root);
        while (q.size > 0) {
            let level = [];
            let size = q.size;
            for (let i = 0; i < size; i++) {
                let node = q.dequeue();
                if (node.left != null) {
                    q.enqueue(node.left);
                }
                if (node.right != null) {
                    q.enqueue(node.right);
                }
                level.push(node.val)
            }
            res.push(level)
        }

        return res;
    }
}

class CustQueue {
    constructor() {
        this.data = Object.create(null);
        this.head = 0;
        this.tail = 0;
    }
    enqueue(val) {
        this.data[this.tail++] = val;
    }
    dequeue() {
        if (this.size === 0) return undefined;
        const val = this.data[this.head];
        delete this.data[this.head++];
        if (this.head === this.tail) {
            this.head = this.tail = 0;
        }
        return val;
    }
    peek() {
        return this.size === 0 ? undefined : this.data[this.head];
    }
    get size() {
        return this.tail - this.head;
    }
}
