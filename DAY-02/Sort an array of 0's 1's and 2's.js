/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    nums.sort((a,b)=>a-b);
};


//Second approach
/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    let ones=0;
    let two=0;
    let zero=0;
    for(let i=0; i<nums.length; i++){
        if(nums[i]===1){
            ones++;
        }
         if(nums[i]===2){
            two++;
        }
         if(nums[i]===0){
            zero++;
        }
    }

    let index=0;
    while(zero--){
       nums[index++]=0; 
    }

      while(ones--){
       nums[index++]=1; 
    }
      while(two--){
       nums[index++]=2; 
    }

};

//Third approach
/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    let low =0;
    let mid=0;
    let high = nums.length-1;
    while(mid<=high){
        if(nums[mid]===0){
            [nums[mid], nums[low]]= [nums[low], nums[mid]];
            low++;
            mid++;
        }else if(nums[mid]===1){
           mid++;   
        }else{
            [nums[mid], nums[high]]= [nums[high], nums[mid]];
           high--;  
        }
    }
};