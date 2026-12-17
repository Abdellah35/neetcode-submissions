class PrefixTree {
    constructor() {
        this.trie = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.trie;
        for (let ch of word) {
            if (!node.children.has(ch)) {
                node.children.set(ch, new TrieNode());
            }
            node = node.children.get(ch);
        }
        node.word = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let node = this.trie;
        for (let ch of word) {
            if (!node.children.has(ch)) {
                return false;
            }
            node = node.children.get(ch);
        }

        return node.word;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let node = this.trie;
        for (let ch of prefix) {
            if (!node.children.has(ch)) {
                return false;
            }
            node = node.children.get(ch);
        }

        return true;
    }
}

class TrieNode {
    constructor() {
        this.children = new Map();
        this.word = false;
    }
}