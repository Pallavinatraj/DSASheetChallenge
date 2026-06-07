/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function(nums) {
    let count=0;
    for(let i=0; i<nums.length; i++){
        for(let j=i+1; j<nums.length; j++){
            if(nums[i]>(2*nums[j])){
                count++;
            }
        }
    }
    return count;
};


/**
 * @param {number[]} nums
 * @return {number}
 */
var reversePairs = function(nums) {
    return mergeSort(0, nums.length - 1, nums);
};

var mergeSort = function(low, high, nums){
    if(low >= high) return 0;
    
    let mid = Math.floor((low + high) / 2);
    let count = 0;
    
    count += mergeSort(low, mid, nums);
    count += mergeSort(mid + 1, high, nums);
    count += countPairs(low, mid, high, nums);
    merge(low, mid, high, nums);
    
    return count;
}

var countPairs = function(low, mid, high, nums){
    let count = 0;
    let right = mid + 1;
    
    for(let i = low; i <= mid; i++){
        while(right <= high && nums[i] > 2 * nums[right]) {
            right++;
        }
        count += (right - (mid + 1));
    }
    return count;
}

var merge = function(low, mid, high, nums){
    let temp = [];
    let right = mid + 1;
    let left = low;
    
    while(left <= mid && right <= high){
        if(nums[left] > nums[right]){
            temp.push(nums[right]);
            right++;
        } else {
            temp.push(nums[left]);
            left++;
        }
    }

    while(left <= mid){
        temp.push(nums[left]);
        left++;
    }
    while(right <= high){
        temp.push(nums[right]);
        right++;
    }

    for (let i = low; i <= high; i++) {
        nums[i] = temp[i - low];
    }
}