// Typing Effect
const text = "Hi, I'm Thulasi Prasad";
let index = 0;
function typingEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect, 100);
    }
}
typingEffect();

// About Section
document.getElementById("aboutText").innerText =
    "I am a frontend developer focused on JavaScript, responsive design, and preparing for React development.";

// Education
const education = [
    "B.Tech - Computer Science",
    "Diploma - Information Technology"
];
const eduList = document.getElementById("educationList");
education.map(item => {
    const li = document.createElement("li");
    li.innerText = item;
    eduList.appendChild(li);
});

// Skills
const skills = ["HTML", "CSS", "JavaScript", "Bootstrap", "Git", "React Basics"];
const skillsBox = document.getElementById("skillsBox");

skills.forEach(skill => {
    skillsBox.innerHTML += `
        <div class="col-md-4">
            <div class="skill-card">${skill}</div>
        </div>
    `;
});

// Projects
const projects = [
    { name: "Weather App", desc: "API based weather application" },
    { name: "To Do App", desc: "Task manager using Local Storage" },
    { name: "Portfolio Website", desc: "Personal portfolio project" }
];

const projectBox = document.getElementById("projectBox");
projects.map(p => {
    projectBox.innerHTML += `
        <div class="col-md-4">
            <div class="project-card">
                <h5>${p.name}</h5>
                <p>${p.desc}</p>
            </div>
        </div>
    `;
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("status").innerText =
        "Message sent successfully (Email API integration placeholder)";
});
