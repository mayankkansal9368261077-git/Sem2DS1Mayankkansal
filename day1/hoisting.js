const myPromise = new Promise((resolve, reject) =>{
    let age=20;
    if(age>18)
        resolve("Eligeble to vote")
    else
        reject("Not Eligeble to vote")
})
console.log(a);
const checkVoteEligeblity = () =>{
    const response=await myPromise;
    console.log(response);
}
checkVoteEligeblity();