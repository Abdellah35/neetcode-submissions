class KthLargest {
    /**
     * @param {number} k
     * @param {number[]} nums
     */
    constructor(k, nums) {
        this.heap = [];
        this.k = k;
        this.heapify(nums);
    }

    push(val) {
        this.heap.push(val);
        let i = this.heap.length - 1;

        while (i > 1 && this.heap[i] < this.heap[Math.floor(i/2)]) {
            let tmp = this.heap[i];
            this.heap[i] = this.heap[Math.floor(i/2)];
            this.heap[Math.floor(i/2)] = tmp;
            i = Math.floor(i/2);
        }
        while (this.heap.length - 1 > this.k) {
            this.pop();
        }
    }

    pop() {
        if (this.heap.length == 1) {
            return -1;
        }
        if (this.heap.length == 2) {
            return this.heap.pop();
        }

        let res = this.heap[1];
        this.heap[1] = this.heap.pop();

        let i = 1;
        while (2*i < this.heap.length) {
            if ((2*i + 1) < this.heap.length && this.heap[2*i + 1] < this.heap[2*i] &&
            this.heap[i] > this.heap[i*2 + 1]) {
                let tmp = this.heap[i];
                this.heap[i] = this.heap[i*2 + 1];
                this.heap[i*2 + 1] = tmp;
                i = i*2 + 1;
            } else if(this.heap[i*2] < this.heap[i]) {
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

    heapify(arr) {
        arr.push(arr[0]);
        this.heap = arr;

        let cur = Math.floor((this.heap.length - 1) / 2);
        while (cur > 0) {
            let i = cur;
            while (2 * i < this.heap.length) {
                if ((2*i + 1) < this.heap.length && this.heap[i*2 + 1] < this.heap[i*2] && 
                this.heap[i*2 + 1] < this.heap[i]) {
                    let tmp = this.heap[i];
                    this.heap[i] = this.heap[i*2 + 1];
                    this.heap[i*2 + 1] = tmp;
                    i = i*2 + 1;
                } else if (this.heap[i*2] < this.heap[i]) {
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

        while (this.heap.length - 1 > this.k) {
            this.pop();
        }
    }

    /**
     * @param {number} val
     * @return {number}
     */
    add(val) {
        console.log(this.heap)
        this.push(val);
        console.log(this.heap)
        return this.heap[1];
    }
}
