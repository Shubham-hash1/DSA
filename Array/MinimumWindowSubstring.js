function minWindow(s, t) {
    if (s.length < t.length) return "";

    const need = new Map();

    for (const ch of t) {
        need.set(ch, (need.get(ch) || 0) + 1);
    }

    let left = 0;
    let formed = 0;
    let required = t.length;

    let minLen = Infinity;
    let start = 0;

    for (let right = 0; right < s.length; right++) {
        const char = s[right];

        if (need.has(char)) {
            need.set(char, need.get(char) - 1);

            if (need.get(char) >= 0) {
                formed++;
            }
        }

        while (formed === required) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                start = left;
            }

            const leftChar = s[left];

            if (need.has(leftChar)) {
                need.set(leftChar, need.get(leftChar) + 1);

                if (need.get(leftChar) > 0) {
                    formed--;
                }
            }

            left++;
        }
    }

    return minLen === Infinity
        ? ""
        : s.substring(start, start + minLen);
}

const s = "ADOBECODEBANC"
const t = "ABC"

console.log(minWindow(s,t));
