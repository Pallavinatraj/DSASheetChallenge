/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function(nums) {
    let value = nums.length/3; 
    let map = new Map();
    let arr =[];
    for(let i=0; i<nums.length; i++){
        map.set(nums[i], (map.get(nums[i])|| 0)+1)
        if(map.get(nums[i])>value && !arr.includes(nums[i])){
            arr.push(nums[i]);
        };
       
    }
    return arr;
 
};


/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function(nums) {
    let cnt1 =0;
    let cnt2 = 0;
    let el1=0;
    let el2=0;
    let arr=[]

    for(let i=0; i<nums.length; i++){
        if(cnt1===0 && nums[i]!==el2){
            cnt1=1;
            el1=nums[i];
        }else if(cnt2 ===0 && nums[i]!==el1){
            cnt2=1;
            el2=nums[i];
        }else if(el1===nums[i]){
            cnt1++;
        }else if(el2===nums[i]){
            cnt2++;
        }else{
            cnt1--; cnt2--;
        }
    }
   let value = Math.floor(nums.length/3);
   cnt1=0;
   cnt2=0;
    for(let i=0; i<nums.length; i++){
        if(el1===nums[i]){
            cnt1++;
        }
        else if(el2===nums[i]){
            cnt2++;
        }

    }

 if(cnt1>value){
        arr.push(el1);
    }

         if(cnt2>value ){
        arr.push(el2);
    }
return arr;
 
};