const generate=()=>{
    const str="ABCDEFGHIJKLMNOPQRSTUVWZYZqwertyuiopasdfghjklzxcvbnm1234567890";
    let ans="" ;
    for(let i=0;i<6;i++){
        ans=ans+str.charAt(Math.floor(Math.random()*str.length))
    }
    return ans;
}
module.exports=generate