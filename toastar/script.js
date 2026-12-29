
function createToaster(config) {

    const parent = document.querySelector('.parent');

    parent.classList.add(
        config.positionX === 'right' ? 'right-5' : 'left-5',
        config.positionY === 'bottom' ? 'bottom-5' : 'top-5'
    );

    return function (value) {

        let div = document.createElement('div');

        div.textContent = value;

        div.className = `toaster ${
            config.theme === 'dark'
                ? "bg-gray-800 text-white"
                : "bg-gray-100 text-black"
        } self-start inline-block px-6 py-3 rounded shadow-lg`;

        parent.appendChild(div);

        setTimeout(() => {
            parent.removeChild(div);
        }, config.duration * 1000);
    };
}


let toaster = createToaster({
    positionX: 'right',
    positionY: "top",
    theme: 'dark',
    duration: "3"

})

toaster('helloo wife')
setTimeout(() => {
    toaster('task accepted')
}, 2000);
