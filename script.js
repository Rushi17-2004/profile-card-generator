let btn = document.querySelector("#btn");
let username = document.querySelector("#name");
let user_email = document.querySelector("#email");
let user_number = document.querySelector("#number");
let user_url = document.querySelector("#url");
let main = document.querySelector("main");



function form() {
    btn.addEventListener("click", function (e) {

        e.preventDefault();

        // 1. NAME VALIDATION
        if (username.value.trim() === "") {
            alert("Please enter a valid name before submitting!");
            return;
        } else if (/[0-9/?,<\>~+_\-{}|\[\]]/.test(username.value)) {
            alert("This is an invalid name! Names cannot contain numbers or special symbols.");
            return;
        }

        // 2. EMAIL VALIDATION
        else if (user_email.value.trim() === "") {
            alert("Please enter a valid email before submitting!");
            return;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user_email.value)) {
            alert("Please enter a valid email address (e.g., name@gmail.com)!");
            return;
        }

        // 3. PHONE NUMBER VALIDATION
        else if (user_number.value.trim() === "") {
            alert("Please enter a phone number before submitting!");
            return;
        } else if (!/^[0-9]{10}$/.test(user_number.value.trim())) {
            // 🚀 Checks if the input is EXACTLY 10 digits and numbers only
            alert("Please enter a valid 10-digit mobile number!");
            return;
        }

        // 4. PHOTO URL VALIDATION (Optional but highly recommended)
        else if (user_url.value.trim() === "") {
            alert("Please enter a user photo URL before submitting!");
            return;
        } 

        let currentCards = document.querySelectorAll(".user-card");
        if (currentCards.length >= 3) {
            alert("Limit reached! You can only create 3 cards. Delete an existing card to add a new one.");
            return;
        }

        // card element //
        let card = document.createElement("div");
        card.className = "user-card";
        main.appendChild(card);
        card.style.display = "flex";

        // icon element //
        let cardIcon = document.createElement("i");
        cardIcon.className = "icon";
        cardIcon.classList.add("fa-solid", "fa-xmark");
        card.appendChild(cardIcon);

        cardIcon.addEventListener("click", function () {
            card.remove();
        });

        // photo url //
        let cardUrl = document.createElement("div");
        cardUrl.className = "photo";
        if (url.value) {
            cardUrl.style.backgroundImage = "url(" + user_url.value + ")";
        }
        card.appendChild(cardUrl);

        // name element //
        let bigname = document.createElement("h1");
        bigname.className = "name";
        bigname.innerText = username.value;
        card.appendChild(bigname);

        //email element //
        let cardEmail = document.createElement("h3");
        cardEmail.className = "card-email";
        cardEmail.innerText = user_email.value;
        card.appendChild(cardEmail);

        //number element //
        let cardNum = document.createElement("h3");
        cardNum.className = "card-num";
        cardNum.innerText = user_number.value;
        card.appendChild(cardNum);



        username.value = "";
        user_email.value = "";
        user_number.value = "";
        user_url.value = "";

    });

}

form();