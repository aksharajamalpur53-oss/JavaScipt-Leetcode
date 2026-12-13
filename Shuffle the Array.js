/**
 * @param {number[]} nums
 * @param {number} n
 * @return {number[]}
 */
var shuffle = function(nums, n) {
    let arr =[];
    for(let x = 0 ; x < n ; x++){
        arr.push(nums[x]);
        arr.push(nums[x+n]);
        

    }
    return arr;
    
};