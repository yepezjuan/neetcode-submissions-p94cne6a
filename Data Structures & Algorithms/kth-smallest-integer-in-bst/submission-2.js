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
        let values = this.inOrder(root,[])
        return values[k -1]
    }

    inOrder(root,result){
        if(!root) return
        this.inOrder(root.left, result)
        result.push(root.val)
        this.inOrder(root.right,result)
        return result
    }

    // build out helper function

    /// need to use a binary search for storing values
    // ez to organize the values like that
}
