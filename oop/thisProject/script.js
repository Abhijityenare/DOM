let form = document.querySelector('#userForm')
let userName = document.querySelector('#name')
let age = document.querySelector('#age')
let profession = document.querySelector('#profession')
let image = document.querySelector('#image')
let deleteBtn = document.querySelector('.deleteBtn')
const userManeger = {
    users: [],

    init: function () {
        form.addEventListener('submit', this.submitForm.bind(this))
          this.renderUi = this.renderUi.bind(this)
    },

    submitForm: function (e) {
        e.preventDefault()
        this.addUser()
    },

    addUser: function () {
        this.users.push({
            id:Date.now(),
            name: userName.value,
            age: age.value,
            profession: profession.value,
            image: image.value
        })
        form.reset()
        this.renderUi()
    },
    renderUi : function(){
        document.querySelector('#usersContainer').innerHTML = ""
        this.users.forEach((user)=>{
            let card = document.createElement('div')
card.className = 'bg-[#1a1d27] border border-gray-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition duration-300'

let img = document.createElement('img')
img.src = user.image
img.alt = 'User profile'
img.className = 'w-full h-52 object-cover'

let content = document.createElement('div')
content.className = 'p-5'

let heading = document.createElement('h3')
heading.className = 'text-xl font-bold text-white'
heading.textContent = user.name

let age = document.createElement('p')
age.className = 'text-gray-400 text-sm mt-1'
age.textContent = `${user.age} year old`

let profession = document.createElement('p')
profession.className = 'text-indigo-400 font-medium mt-3'
profession.textContent = user.profession

let deleteBtn = document.createElement('button')
deleteBtn.className = 'deleteBtn mt-5 w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-semibold py-2 rounded-lg transition'
deleteBtn.textContent = 'Delete User'

deleteBtn.addEventListener('click',()=>{
    this.removeUser(user.id)
})

// Append elements
content.append(heading, age, profession, deleteBtn)

card.append(img, content)
// Add card to container
document.querySelector('#usersContainer').append(card)
        })
    },
    removeUser: function (id) {
        this.users= this.users.filter((user)=>  user.id !== id)
        this.renderUi()
    }
}

userManeger.init()