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

        if(!root) return []
        let output = []
        let queue = [root]

        // need to do a BFS for sure since dealing with levels
        // not sure how I should be storing in queue
        while(queue.length){

           let qLength = queue.length
           let level = []
           for(let i = 0; i < qLength; i++){
                let currNode = queue.shift()
                level.push(currNode.val)
                if(currNode.left) queue.push(currNode.left)
                if(currNode.right) queue.push(currNode.right)
           }

           output.push(level)
          
        }

        return output
    }
}
