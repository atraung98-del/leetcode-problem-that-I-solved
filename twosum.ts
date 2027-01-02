// target is 9;
// when you want to get any target like 26//
// current code is multiply//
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

// get last number and remove
let num:number=1234;
let lastdigit:number=num%10;

num=Math.floor(num/10)
console.log(lastdigit)
console.log(num)

// array number finding two time

var containsDuplicate = function(nums:any) {
    
    for (let i=0;i<nums.length;i++){
        for(let j=i+1;j<nums.length;j++){
            if(nums[i]===nums[j]){
                return true;
            }
            
        }
        
    }
    
return false;
};
console.log(containsDuplicate([1,2,3,1]))
console.log(containsDuplicate([1,2,3,4]))
console.log(containsDuplicate([1,1,1,3,3,4,3,2,4,2]))
containsDuplicate
export{}