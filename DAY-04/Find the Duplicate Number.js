/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {
    let count = 0;
    for(let i=0; i<nums.length; i++){
        for(let j=i+1; j<nums.length; j++){
            if(nums[i]===nums[j]){
                return nums[i];
            }
        }
    }
};


/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {
    nums.sort((a,b)=>a-b);
    for(let i=0; i<nums.length; i++){
        if(nums[i]===nums[i+1]){
            return nums[i];
        }
    }
    
};


/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {
    let map = new Map();
    for(let num of nums){
        if(!map.has(num)){
            map.set(num,num)
        }else{
            return num;
        }
    }
    
};


/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {
    let arr = new Array(nums.length+1).fill(0);
    for(let i=0; i<nums.length; i++){
        if(arr[nums[i]]===0){
            arr[nums[i]]++;
        }else{
            return nums[i];
        }
    }
};


/**
 * @param {number[]} nums
 * @return {number}
 */
var findDuplicate = function(nums) {
    let slow = nums[0];
    let fast = nums[0];

   do{
      slow = nums[slow];
      fast = nums[nums[fast]];
   }while(nums[slow]!== nums[fast]);

    fast = nums[0];
   while(slow !==fast){
      slow= nums[slow];
      fast= nums[fast];
   }
   return slow;
};