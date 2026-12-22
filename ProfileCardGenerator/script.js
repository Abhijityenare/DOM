
let name = document.querySelector("#name");
let age = document.querySelector("#age");
let profession = document.querySelector("#profession");
let image = document.querySelector("#image");

let generateBtn = document.querySelector("#generateBtn");
let profileContainer = document.querySelector("#profileContainer");

generateBtn.addEventListener("click", () => {

    

    // Collect user data
    let userName = name.value.trim();
    let userAge = age.value;
    let userProfession = profession.value.trim();
    let userImage = image.files[0];

    // Validation
    if (!userName || !userAge || !userProfession || !userImage) {
        alert("Please fill all details!");
        return;
    }

    if (Number(userAge) <= 0 || !Number.isInteger(Number(userAge))) {
        alert("Please enter a valid age!");
        return;
    }

    if (!userImage.type.startsWith("image/")) {
        alert("Please upload a valid image!");
        return;
    }

    // Create image URL
    let imageURL = URL.createObjectURL(userImage);

    // Create profile card
    let card = document.createElement("div");
    card.classList.add("profile-card");

    // Profile image container
    let profileImg = document.createElement("div");
    profileImg.classList.add("profile-img");

    let img = document.createElement("img");
    img.src = imageURL;
    img.alt = "Profile Image";

    profileImg.appendChild(img);

    // Name
    let heading = document.createElement("h3");
    heading.textContent = userName;

    // Age
    let ageElement = document.createElement("p");
    ageElement.classList.add("age");
    ageElement.textContent = `Age: ${userAge}`;

    // Profession
    let professionElement = document.createElement("p");
    professionElement.classList.add("profession");
    professionElement.textContent = userProfession;

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete Profile";

    // Delete functionality
    deleteBtn.addEventListener("click", () => {
        card.remove();
    });

    // Append all elements
    card.appendChild(profileImg);
    card.appendChild(heading);
    card.appendChild(ageElement);
    card.appendChild(professionElement);
    card.appendChild(deleteBtn);

    // Display card
    profileContainer.appendChild(card);
    // Clear input fields after generating profile
name.value = "";
age.value = "";
profession.value = "";
image.value = "";


});
