/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var nextPermutation = function(nums) {
   let pivot = -1;
   for(let i=nums.length-1; i>=0 ; i--){
      if(nums[i+1]>nums[i]){
        pivot = i;
        break;
      }
   } 

   if(pivot ===-1){
      reverse(0, nums.length-1, nums);
      return ;
   }

    for (let i = nums.length - 1; i >= 0; i--) {
        if (nums[pivot] < nums[i]) {
          [nums[pivot], nums[i]]= [nums[i], nums[pivot]] 
          break;         
        }
    }

    reverse(pivot+1, nums.length-1, nums);


};

let reverse = function (start , end, nums){
    while(start<end){
        [nums[start], nums[end]]=[nums[end], nums[start]];
        start++;
        end--;
    }
}