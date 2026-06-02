/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
let sum =0;
for(let i=0; i<prices.length; i++){
    for(let j=prices.length-1; j>=i; j--){
        let temp = prices[j]-prices[i];
        sum=Math.max(sum, temp);
    }
}
return sum;

};



//second approach
/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let price = Infinity;
    let profit =0;
    for(let i=0; i<prices.length; i++){
        if(prices[i]<price){
            price=prices[i]
        }else{
            profit = Math.max(prices[i]-price, profit)
        }
    }
    return profit;
};