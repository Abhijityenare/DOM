function getUsers(){
    fetch('https://randomuser.me/api/?results=3')
.then((raw)=> raw.json())
.then((data)=>{
    document.querySelector('.cards').innerHTML = ""
    data.results.forEach(function(user){
       // Create card
       console.log(user)
let card = document.createElement("div");
card.className = "bg-white flex gap-4 w-72 rounded-xl shadow-lg p-5";

// Create image
let img = document.createElement("img");
img.src = user.picture.large;
img.className = "w-24 h-24 rounded-full mx-auto object-cover";

// Create content div
let content = document.createElement("div");
content.className = "text-center mt-4";

// Create heading
let name = document.createElement("h2");
name.className = "text-xl font-bold text-gray-800";
name.textContent = user.name.first + " " + user.name.last;

// Create email
let email = document.createElement("p");
email.className = "text-gray-500 text-sm mt-1";
email.textContent = user.email;

// Create ID
let id = document.createElement("p");
id.className = "text-blue-600 font-semibold mt-3";
id.textContent = "ID: 101";

// Append elements
content.append(name, email, id);

card.append(img, content);

// Add card to body
document.querySelector('.cards').appendChild(card)
    })
})
}

document.querySelector('button')
.addEventListener('click',function(){
    getUsers()
})