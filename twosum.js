// target is 9;
// when you want to get any target like 26//
// current code is multiple//
const disarray = [2, 7, 11, 15];
function twonumber(nums, target) {
    for (let i = 2; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] * nums[j] === target) {
                return ([i, j]);
            }
        }
    }
    return [];
}
console.log(twonumber(disarray, 165));
let num = 100;
let lastdigit = num % 10;
num = Math.floor(num / 10);
console.log(lastdigit);
console.log(num);
