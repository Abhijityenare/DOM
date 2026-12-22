
const users = [
    {
        name: "amisha rathor",
        pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=687&auto=format&fit=crop",
        bio: "My energy stays sacred. Access remains earned."
    },
    {
        name: "riya sharma",
        pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=687&auto=format&fit=crop",
        bio: "Creating my own sunshine every single day."
    },
    {
        name: "aarav patel",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=687&auto=format&fit=crop",
        bio: "Dream big, stay humble, work hard."
    },
    {
        name: "priya singh",
        pic: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=687&auto=format&fit=crop",
        bio: "A little chaos, a lot of ambition."
    },
    {
        name: "rohan mehta",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=687&auto=format&fit=crop",
        bio: "Focused on growth, not competition."
    },
    {
        name: "ananya desai",
        pic: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=687&auto=format&fit=crop",
        bio: "Collecting memories, not expectations."
    },
    {
        name: "kabir malhotra",
        pic: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=687&auto=format&fit=crop",
        bio: "Silence speaks louder than words."
    },
    {
        name: "sneha kulkarni",
        pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=687&auto=format&fit=crop",
        bio: "Be real, be kind, be unstoppable."
    }
];

const container = document.querySelector("#users-container");

function showUsers(arr) {

    // Clear previous cards
    container.innerHTML = "";

    arr.forEach(user => {

        // Create card
        const card = document.createElement("div");
        card.classList.add("card");

        // Create image
        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");

        // Create blurred layer
        const blurredLayer = document.createElement("div");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;
        blurredLayer.classList.add("blurred-layer");

        // Create content
        const content = document.createElement("div");
        content.classList.add("content");

        // Create heading
        const heading = document.createElement("h3");
        heading.textContent = user.name;

        // Create paragraph
        const paragraph = document.createElement("p");
        paragraph.textContent = user.bio;

        // Append elements
        content.appendChild(heading);
        content.appendChild(paragraph);

        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        container.appendChild(card);

    });

}

// Display all users initially
showUsers(users);


const search = document.querySelector("#search");

search.addEventListener("input",function(){
    let newUsers = users.filter((user)=>{
        return user.name.startsWith(search.value)
    })

    showUsers(newUsers)
})