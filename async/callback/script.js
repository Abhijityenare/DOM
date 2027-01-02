function profileLakerAao(usernmae , cb ){
        console.log("fetching user details ....")

    setTimeout(() => {
        cb({_id : 1 ,usernmae,age:21,email:"abhi@abhi.com"})
    }, 3000);
}
function postLekerAao(id,cb){
    console.log("fetching posts")
    setTimeout(() => {
        cb({_id : id, posts : ["hello","hey","bhye"]})
    }, 3000);
}

function savePostslao(id,cb){
    console.log('fetching saved posts')
    setTimeout(() => {
        cb({id : id, saved:[23,232,2323]})
    }, 3000);
}
profileLakerAao("harsh",function(data){
    console.log(data)
    postLekerAao(data._id,function(posts){
        console.log(posts)
        savePostslao(data._id,function(saved){
            console.log(saved)
        })
    })
})