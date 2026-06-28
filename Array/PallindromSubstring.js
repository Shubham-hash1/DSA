//Brute force approach
function longestPalindrome(s) {
    if (!s || s.length < 1) return "";
    
    let longest = "";

    // Helper function to check if a string is a palindrome
    function isPalindrome(str) {
        let left = 0;
        let right = str.length - 1;
        while (left < right) {
            if (str[left] !== str[right]) return false;
            left++;
            right--;
        }
        return true;
    }

    // Generate all substrings
    for (let i = 0; i < s.length; i++) {
        for (let j = i; j < s.length; j++) {
            let substring = s.slice(i, j + 1);
            
            // If it's a palindrome and longer than our current max, update it
            if (substring.length > longest.length && isPalindrome(substring)) {
                longest = substring;
            }
        }
    }

    return longest;
}

// Example:
console.log(longestPalindrome("babad"));

// alternate 

function countSubstrings(st) {
    if (!st) return 0;
    let totalCount = 0;

    // Helper function to expand outward and count valid palindromes
    function expandAndCount(left, right) {
        let count = 0;
        // Expand outward as long as characters match and boundaries are valid
        while (left >= 0 && right < st.length && st[left] === st[right]) {
            count++; // Found a valid palindrome!
            left--;  // Move left pointer outward
            right++; // Move right pointer outward
        }
        return count;
    }

    for (let i = 0; i < st.length; i++) {
        // Case 1: Odd length palindromes (e.g., center is "a")
        totalCount += expandAndCount(i, i);
        
        // Case 2: Even length palindromes (e.g., center is between "a" and "a")
        totalCount += expandAndCount(i, i + 1);
    }

    return totalCount;
}

console.log(countSubstrings("abc")); // Output: 3
console.log(countSubstrings("aaa")); // Output: 6