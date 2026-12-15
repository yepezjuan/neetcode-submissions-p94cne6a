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
       
    

        function backtrack(row,col,i) {
            if(i == word.length) return true
            let key = `${row},${col}`
            if(row < 0 || col < 0 || row >= ROWS || col >= COLS || i == word.length || visited.has((key))||  board[row][col] !== word[i]) return false
            
            visited.add(key)

            let res = (backtrack(row + 1,col, i + 1) ||
            backtrack(row - 1,col, i + 1) ||
            backtrack(row,col + 1, i + 1) ||
            backtrack(row,col - 1, i + 1))
            visited.delete((key))

            return res
        } 

        for(let r = 0; r < ROWS;r++ ){
            for(let c = 0; c < COLS; c++){
                if(backtrack(r,c,0)) return true
            }
        }

        return false
    }
}
