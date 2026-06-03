/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
    intervals.sort((a,b)=>a[0]-b[0]);
    let i=0;
    let n= intervals.length;
    let arr =[]
    while(i<n){
        let start = intervals[i][0];
        let end = intervals[i][1];
        let j=i+1;
        while(j<n && intervals[j][0]<=end){
            end=Math.max(end, intervals[j][1]);
            j++
        }
        arr.push([start,end]);
        i=j;
    }
    return arr;
};

/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
    intervals.sort((a,b)=>a[0]-b[0]);
    let arrys=[]
    for(let arr of intervals){
        if(arrys.length===0 || arrys[arrys.length-1][1]<arr[0]){
            arrys.push(arr)
        }else{
           arrys[arrys.length-1][1]=Math.max(arrys[arrys.length-1][1], arr[1]);
        
        }
    }
    return arrys;
};