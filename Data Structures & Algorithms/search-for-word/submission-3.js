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

        //helper function
        // calling helper on each board node
        // need to track row and col
        function backtrack(r,c,i){
            if(i == word.length) return true
            let key =  `${r},${c}`
            if(r < 0 || c < 0 || r >= ROWS || c >= COLS || visited.has(key )|| board[r][c] != word[i]) return false
            
            visited.add(key)

            let sol = ( backtrack(r + 1, c,i + 1) ||
                        backtrack(r - 1, c, i + 1) ||
                        backtrack(r, c+1, i + 1) ||
                        backtrack(r, c-1, i + 1))

            visited.delete(key)

            return sol

        }

        for(let i = 0; i < ROWS; i++){
            for(let j = 0; j < COLS; j++){
                if(backtrack(i,j,0)) return true
            }
        }
        return false

        // params are row,col,i (the index of char from word)
    }
}
