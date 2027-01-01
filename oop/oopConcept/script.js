// ---------------------------prototype--------------------


// function CreatePencil(name,price,color,company){
//     this.name = name;
//     this.price = price;
//     this.color = color;

// }

// CreatePencil.prototype.write =  function(text){
//          let h1 = document.createElement('h1')
//          h1.textContent = text;
//          h1.style.color = this.color;
//          document.body.append(h1)
// }   

// let pencil1 = new CreatePencil("abhi","232","green","idk")



// --------------------------classes and methods -----------------------

// class CreatePencil {
//     constructor(name,company,price,color) {
//         this.name = name;
//         this.company = company;
//         this.price = price;
//         this.color = color;
//     }

//     erase(){
//         document.querySelectorAll('h1').forEach((elem)=>{
//            if(elem.style.color == this.color){
//             elem.remove()
//            }
//         })
//     }

//     write(text){
//         let h1 = document.createElement('h1')
//           h1.textContent = text;
//          h1.style.color = this.color;
//          document.body.append(h1)
//     }


// }


// let p1 = new CreatePencil("natraj", "natraj", "3" ,"blue")
// let p2 = new CreatePencil("natraj", "natraj", "3" ,"black")



// ----------------------------------extend and super -------------------
// class User{
//     constructor(name,address,username,email){
//         this.name = name;
//         this.address = address;
//         this.username = username;
//         this.email = email;
//     }
//     write(text){
//         let h1 = document.createElement('h1')
//         h1.textContent = `${this.name} : ${text}`
//         document.body.append(h1)
//     }


// }

// class Admin extends User{
//     constructor(name,address,username,email){
//         super(name,address,username,email)
//         this.role = 'Admin'
//     }

//     remove(){
//         document.querySelectorAll('h1').forEach((elem)=>{
//             elem.remove()
//         })
//     }


// }

// u1 = new User("abhi","supa","abhi","abhijityenare@gamil.com")
// u2 = new User("vaishnavi","supa","abhi","abhijityenare@gamil.com")
// let admin = new Admin("admin","supa","abhi","abhijityenare@gamil.com")


_____