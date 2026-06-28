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
console.log(longestPalindrome("babad")); // Output: "bab" or "aba"