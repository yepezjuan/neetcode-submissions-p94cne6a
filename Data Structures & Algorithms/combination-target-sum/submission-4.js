class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        // template backtracking algo:
        let output = []
        let sol = []

        backtrack(0,0)
        return output

        function backtrack(i,currSum) {
            // conditionals unique to problem
            if(currSum == target ){ 
                output.push([...sol])
                return}
            if(i == nums.length || currSum > target) return
            

            // simple 4 steps to backtracking:
            // skip curr i
            backtrack(i + 1, currSum)
            // push i into sum
            sol.push(nums[i])
            // backtrack with new sum 
            backtrack(i, currSum + nums[i])
            // pop num[i] from sol
            sol.pop()
            return
        }
    }
}
