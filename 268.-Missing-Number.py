class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        s1=0
        n=len(nums)
        sum=int(n*(n+1)//2)
        for i in range(n):
            s1+=nums[i]
        return (sum-s1)
