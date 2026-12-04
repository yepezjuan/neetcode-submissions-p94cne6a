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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        let traversal = this.inOrder(root,[])
        console.log(traversal)
        return traversal[k - 1]
    }

    inOrder(node,result){
        if(!node) return result
        this.inOrder(node.left,result)
        result.push(node.val)
        this.inOrder(node.right, result)

        return result
    }
}
