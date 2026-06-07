/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let map = new Map();
    let value = nums.length/2;
    for(let i=0; i<nums.length; i++){
        map.set(nums[i],  (map.get(nums[i]) || 0)+1);
        if(map.get(nums[i])>value){
            return nums[i]
        }
    }
    
};


/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let majority = 0;
    let res = 0;
    for(let i=0; i<nums.length; i++){
       if(majority ===0){
        res= nums[i];
       }
       majority += (res===nums[i])?1:-1;
    }
    return res;
    
};