
let progress = document.querySelector('.progress-bar')
let text = document.querySelector('#percentage')
let after = document.querySelector('#status')
let count = 0;
let second = 10;

let interval = setInterval(()=>{
    if (count <= 99) {
        count++;
        progress.style.width = `${count}%`;
        text.textContent = `${count}%`
    } else {
        after.textContent = "downloaded"
        clearInterval(interval);
        
    }
},(second * 1000)/100)