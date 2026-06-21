var productExceptSelf = function(nums) {
    const n = nums.length;
    const result = new Array(n);

    // Step 1: Prefix product
    result[0] = 1;
    for (let i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }

    // Step 2: Suffix product
    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }

    return result;
};

const nums = [1,2,3,2,4,5]

console.log(productExceptSelf(nums));

