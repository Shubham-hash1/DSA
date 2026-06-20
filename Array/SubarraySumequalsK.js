function subarraySum(nums, k) {
    const map = new Map();
    map.set(0, 1); // empty prefix sums to 0, occurs once
    
    let sum = 0;
    let count = 0;
    
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        
        // If (sum - k) has occurred before, those are valid subarrays
        if (map.has(sum - k)) {
            count += map.get(sum - k);
        }
        
        // Record current prefix sum
        map.set(sum, (map.get(sum) || 0) + 1);
    }
    
    return count;
}

const nums = [1,2,3,4];
const k = 7;

console.log(subarraySum(nums, k));
