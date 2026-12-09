// Welcome message
alert("Welcome to BHASWANTH's Portfolio!");

// 1. Time-based greeting

const hour = new Date().getHours();

let greeting;

if (hour < 12) {
    greeting = "Good Morning";
}
else if (hour < 17) {
    greeting = "Good Afternoon";
}
else {
    greeting = "Good Evening";
}

document.getElementById("greeting").textContent =
    greeting + "!";

// 2. Automatic footer year

document.getElementById("year").textContent =
    new Date().getFullYear();

// 3. Dark and Light Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    }
    else {
        themeBtn.textContent = "Dark Mode";
    }

});

// 4. Skills generated using JavaScript array

const skills = [
    "C",
    "Java",
    "Python",
    "HTML",
    "CSS",
    "SQL"
];

const skillList = document.getElementById("skillList");

for (let i = 0; i < skills.length; i++) {

    const div = document.createElement("div");

    div.textContent = skills[i];

    skillList.appendChild(div);

}

// 5. Contact form validation

const form = document.getElementById("contactForm");

const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("msg").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 3) {
        formMsg.textContent =
            "Name must contain at least 3 characters.";
    }

    else if (!emailPattern.test(email)) {
        formMsg.textContent =
            "Please enter a valid email address.";
    }

    else if (message.length < 10) {
        formMsg.textContent =
            "Message must contain at least 10 characters.";
    }

    else {
        formMsg.textContent =
            "Thank you, " + name + "! Form submitted.";

        form.reset();
    }

});

// 6. Back to Top button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// 7. Confirm before opening project links

const projectLinks =
    document.querySelectorAll(".project-link");

projectLinks.forEach(function(link) {

    link.addEventListener("click", function(e) {

        const answer = confirm(
            "Do you want to open this project?"
        );

        if (!answer) {
            e.preventDefault();
        }

    });

});