
// -----------------------------call----------

// let obj = {
//     name : 'abhi'
// }

// function abcd(){
//     console.log(this.name)
// }

// abcd.call(obj)


// -----------------------apply------

// let obj = {
//     name : 'abhi'
// }

// function abcd(a,b,c){
//     console.log(this.name,a,b,c)
// }

// abcd.apply(obj,[1,2,3])

// _________________________bind___________

// let obj = {
//     name : 'abhi'
// }

// function abcd(a,b,c){
//     console.log(this,a,b,c)
// }

// let fn = abcd.bind(obj,1,2,3)
// fn()