class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const ROWS = board.length
        const COLS = board[0].length
        let visited = new Set()

        for(let r = 0; r < ROWS; r++){
            for(let c = 0; c < COLS; c++){
                if(backtracking(r,c,0)) return true
            }
        }
        return false


        function backtracking(row,col,i){
            if(i == word.length) return true

            let key = `${row}, ${col}`

            //conditional that fails
            if(row < 0 || col < 0 || row == ROWS || col == COLS || board[row][col] != word[i] ||                    visited.has(key)) return false
            visited.add(key)

            let sol =  (backtracking(row + 1, col, i + 1) ||
                    backtracking(row - 1, col, i + 1) ||
                    backtracking(row, col + 1, i + 1) ||
                    backtracking(row, col - 1, i + 1))

            visited.delete(key)
            return sol

        } 

        
    }
}
