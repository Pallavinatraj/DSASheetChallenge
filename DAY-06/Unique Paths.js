/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function(m, n) {
    let aboveRow = new Array(n).fill(1);
    for(let row = 1; row<m; row++ ){
        let currentRow = Array(n).fill(1);
        for(let col = 1; col<n; col++){
            currentRow[col]=currentRow[col-1]+aboveRow[col];
        }
        aboveRow = currentRow;
    }
    return aboveRow[n-1];

};

/**
 * @param {number} m
 * @param {number} n
 * @return {number}
 */
var uniquePaths = function(m, n) {
    let dp= Array.from({length:m},()=>new Array(n).fill(-1));
    //Pure Recursion Top-Down
    function helper(m, n) {
        if (m === 0 && n === 0) return 1;
        if (m < 0 || n < 0) return 0;
        if(dp[m][n] !==-1){
            return dp[m][n];
        }
        let left = helper(m, n - 1);
        let right = helper(m - 1, n);
        dp[m][n]=left + right;
        return dp[m][n];
    }
    return helper(m-1,n-1);
};