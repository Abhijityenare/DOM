
--------------------prototype----------------------------

function CreatePencil(name,price,color,company){
    this.name = name;
    this.price = price;
    this.color = color;
   
}

CreatePencil.prototype.write =  function(text){
         let h1 = document.createElement('h1')
         h1.textContent = text;
         h1.style.color = this.color;
         document.body.append(h1)
}   

let pencil1 = new CreatePencil("abhi","232","green","idk")