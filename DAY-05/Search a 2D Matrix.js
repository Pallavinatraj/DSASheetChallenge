/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    for(let max of matrix){
        for(let i=0; i<max.length; i++){
            if(max[i]===target){
                return true
            }
        }
    }
    return false;
};


/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    for(let max of matrix){
        if(target<=max[max.length-1]){
            let mid= Math.floor(max.length/2);
            if(target<=max[mid]){
              while(mid>=0){
                if(max[mid]===target){
                    return true;
                }
                mid--;
            }}else{
              while(mid<max.length){
                if(max[mid]===target){
                    return true;
                }
                mid++;}
            }  
        }
    }
    return false;
};


/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    for(let max of matrix){
        let left =0;
        let right= max.length-1
        while(left<=right){
            let mid = Math.floor((left+right)/2)
             if(target===max[mid]) return true;

             if(max[mid]<target){
                left=mid+1;
             }else{
                right=mid-1;
             }
        }
    }
    return false
};


/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    let m= matrix.length;
    let n= matrix[0].length;
    let left =0; 
    let right = m*n-1;
    while(left<=right){
        let mid = Math.floor((left+right)/2);
        let row = Math.floor(mid/n);
        let col= mid%n;
         let value = matrix[row][col];
         if(value===target) return true;
         if(value<target){
            left= mid+1;
         }else{
            right=mid-1;
         }
    }
    return false;
};