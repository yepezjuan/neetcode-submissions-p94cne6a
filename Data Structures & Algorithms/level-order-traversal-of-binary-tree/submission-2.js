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
        // neeed to be able to queue each level
        let queue = [root]
        // returning a list output
        let output = []
        // parsing by level so we take care of the root 

        while(queue.length){
            let level = []
            let qLength = queue.length
            
            // only running through the amount of nodes for each level
            for(let i = 0; i < qLength; i++){
                let node = queue.shift()
                level.push(node.val)
                // then add its children
                if(node.left) queue.push(node.left)
                if(node.right) queue.push(node.right)
            }
            output.push(level)

        }
        return output        
        
        // only adding children to queue if they are not NULL
        // push the new made list to the output
    }
}
