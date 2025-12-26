/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    let s1=0 
    let n=nums.length 
    let sum=(n*(n+1)/2)
    for (let i=0;i<nums.length;i++){
        s1=s1+nums[i]
    }
    return (sum-s1)  
};
