class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();

        this.tail = new Node('tail', 0);
        this.head = new Node('head', 0);

        this.tail.prev = this.head;
        this.head.next = this.tail;
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if (this.cache.has(key)) {
            let node = this.cache.get(key);
            this.moveToHead(node);
            return node.value;
        }
        return -1;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if (this.cache.has(key)) {
            let node = this.cache.get(key);
            node.value = value;
            this.moveToHead(node);
        } else {
            let newNode = new Node(key, value)
            newNode.prev = this.tail.prev;
            this.tail.prev.next = newNode;

            newNode.next = this.tail;
            this.tail.prev = newNode;

            this.cache.set(key, newNode)
        }

        while (this.cache.size > this.capacity) {
            let leastUsedKey = this.head.next;
            let next = leastUsedKey.next;
            this.head.next = next;
            next.prev = this.head;
            this.cache.delete(leastUsedKey.key);
        }
    }

    moveToHead(node) {
        // remove it from the list
        let next = node.next;
        let prev = node.prev;
        next.prev = prev;
        prev.next = next;

        // add it to the tail
        node.prev = this.tail.prev;
        this.tail.prev.next = node;
        node.next = this.tail;
        this.tail.prev = node;
    }
}

class Node {
    constructor(key, value) {
        this.key = key;
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}
