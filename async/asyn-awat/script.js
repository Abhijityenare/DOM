// --------------------promices_________

// let pn =  new Promise(function(res,rej){
//     let rn = Math.floor(Math.random()*10)
//     setTimeout(() => {
//         if(rn > 5 )res("resolve with " + rn)
//         else rej("reject with "  + rn)
//     }, 3000);
// })

// pn.then(function(val){
//     console.log(val)
// })
// .catch(function(val){
//     console.log(val)
// })



let pn =  new Promise(function(res,rej){
    let rn = Math.floor(Math.random()*10)
    setTimeout(() => {
        if(rn > 5 )res("resolve with " + rn)
        else rej("reject with "  + rn)
    }, 3000);
})


async function abcd(){
        try {
            let val = await pn;
            console.log(val)
        } catch (error) {
            console.log(error)
        }
}
abcd()