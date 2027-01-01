// target is 9;
// when you want to get any target like 26//
// current code is multiple//
const disarray:number[]=[2,7,11,15];

function twonumber(nums:number[],target:number){
        for(let i=2;i< nums.length;i++){
            for(let j=i+1;j<nums.length;j++){
                    if(nums[i]*nums[j]===target){
                        return ([i,j])
                    }
            }
        }
        return []
}
console.log(twonumber(disarray,165))
export{}