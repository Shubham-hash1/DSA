var containsDuplicate = function(nums) {
    let set = new Set();

    for (let num of nums) {
        if (set.has(num)) {
            return true;
        }
        set.add(num);
    }

    return false;
};
const nums = [1,2,3,2,1]
console.log(containsDuplicate(nums));
