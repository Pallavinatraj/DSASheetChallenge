/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function (nums) {
    //broute force
    let sum = -Infinity;
    let maxi = 0;
    for (let j = 0; j < nums.length; j++) {
        if(maxi<0){
            maxi=0;
        }
        maxi+=nums[j];
        sum=Math.max(maxi, sum)
    }
    return sum;
};




/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function (nums) {
    //broute force
    let sum = -Infinity;
    for (let j = 0; j < nums.length; j++) {
        let temp = 0;
        for (let k = j; k < nums.length; k++) {
            temp += nums[k]
            sum = Math.max(temp, sum);
        }
    }

    return sum;
};