class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {

       // template backtracking problem
        let output = []
        let sol = []

        function backtracking(i,currSum){
            // see what conditions it breaks
            if(currSum == target){
                output.push([...sol])
                return
            }
            if(currSum > target || i == nums.length) return
            
            // actual backtracking
            // add a search
            // remove the search

            backtracking(i + 1, currSum)

            sol.push(nums[i])
            backtracking(i,currSum + nums[i])
            sol.pop()

            


        }

        backtracking(0,0)
        return output
    
    }
}
