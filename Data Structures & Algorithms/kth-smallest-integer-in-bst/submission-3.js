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

        // ALL VALUES TO LEFT OF ROOT ARE LESS THAN ROOT
        // ALL VALUES TO RIGHT OF ROOT ARE GREATER THAN ROOT
        let traversal = this.inOrder(root,[])
        return  traversal[k - 1]
    }

    inOrder(node,result) {

        if(!node) return  result

        this.inOrder(node.left,result)
        result.push(node.val)
        this.inOrder(node.right, result)

        return result
    }
}
