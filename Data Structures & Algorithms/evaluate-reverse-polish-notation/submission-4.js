class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = [];
        let result = 0;
        for (let token of tokens) {
            if (this.isValidNumber(token)) {
                stack.push(Number(token));
            } else {
                if (stack.length >= 2) {
                    let n2 = stack.pop();
                    let n1 = stack.pop()
                    let ans = this.evaluate(n1, n2, token);
                    stack.push(ans);
                } else {
                    return 0;
                }
            }
        }
        return stack.length == 1 ? stack.pop() : 0;
    }

    evaluate(n1, n2, op) {
        if (op === "+") {
            return n1 + n2;
        } else if (op === '-') {
            return n1 - n2;
        } else if (op === "*") {
            return n1 * n2;
        } else if (op === "/") {
            if (n2 === 0) return 0;
            return Math.trunc(n1 / n2);
        } else {
            return 0;
        }
    }

    isValidNumber(value) {
        if (typeof value === "number") {
            return Number.isFinite(value);
        }
        if (typeof value === "string" && value.trim() !== "") {
            return Number.isFinite(Number(value));
        }
        return false;
    }
}
