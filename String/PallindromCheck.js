function pallindrom (pstring) {
    let left = 0;
    let right = pstring.length - 1;
    while(left < right){
        if(pstring[left] !== pstring[right] ){
            return false;
            }
            left++;
            right--;
            }
            return true
    }
const pstring = "mom"
console.log(pallindrom(pstring));

const Tstring = "shubham"
console.log(pallindrom(Tstring));
