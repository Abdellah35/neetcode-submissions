class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        const heap = new Heap();
        heap.heapify(stones);

        while (heap.heap.length > 2) {
            let y = heap.pop();
            let x = heap.pop();
            if (x < y) {
                heap.push(Math.abs(x - y));
            }
        }

        return heap.heap.length == 2 ? heap.heap.pop() : 0;
    }
}

class Heap {
    constructor() {
        this.heap = [];
    }

    heapify(arr) {
        arr.push(arr[0])
        this.heap = Array.from(arr);
        let length = this.heap.length;
        let cur = Math.floor((length - 1) / 2);
        while (cur > 0) {
            let i = cur;
            while (2*i < length) {
                if ((2*i + 1) < length && this.heap[i*2] < this.heap[i*2 + 1] && 
                this.heap[i] < this.heap[i*2 + 1]) {
                    let tmp = this.heap[i];
                    this.heap[i] = this.heap[i*2 + 1];
                    this.heap[i*2 + 1] = tmp;
                    i = i*2 + 1;
                } else if (this.heap[i] < this.heap[i*2]) {
                    let tmp = this.heap[i];
                    this.heap[i] = this.heap[i*2];
                    this.heap[i*2] = tmp;
                    i = i*2;
                } else {
                    break;
                }
            }
            cur--;
        }
    }

    pop() {
        if (this.heap.length == 1) return -1;
        if (this.heap.length == 2) return this.heap.pop();

        let res = this.heap[1];
        this.heap[1] = this.heap.pop();
        let i = 1;
        while(i*2 < this.heap.length) {
            if (i*2 + 1 < this.heap.length && this.heap[i*2] < this.heap[i*2 + 1] &&
            this.heap[i] < this.heap[i*2 + 1]) {
                let tmp = this.heap[i];
                this.heap[i] = this.heap[i*2 + 1];
                this.heap[i*2 + 1] = tmp;
                i = i*2 + 1;
            } else if (this.heap[i] < this.heap[i*2]) {
                let tmp = this.heap[i];
                this.heap[i] = this.heap[i*2];
                this.heap[i*2] = tmp;
                i = i*2;
            } else {
                break;
            }
        }

        return res;
    }

    push(val) {
        this.heap.push(val);
        let i = this.heap.length - 1;
        let parentIdx = Math.floor(i/2);
        while (i > 1 && this.heap[i] > this.heap[parentIdx]) {
            let tmp = this.heap[i];
            this.heap[i] = this.heap[parentIdx];
            this.heap[parentIdx] = tmp;
            i = parentIdx;
        }
    }
}
