function numberOfInversions(arr) {
    let cnt = 0; 
    let n = arr.length;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (arr[i] > arr[j]) cnt++; 
        }
    }
    return cnt;
}
