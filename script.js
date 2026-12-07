
// =====================================
// NIÑA VALERIE GICA
// PERSONAL PORTFOLIO JAVASCRIPT
// =====================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

  navMenu.classList.toggle("active");

  menuToggle.textContent =
    navMenu.classList.contains("active") ? "✕" : "☰";

});


// CLOSE MENU WHEN A LINK IS CLICKED

document.querySelectorAll("#navMenu a").forEach(function(link) {

  link.addEventListener("click", function() {

    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";

  });

});


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// =====================================
// MY SKILLS
//
// TO ADD MORE SKILLS:
// Copy an object and change its details.
// =====================================

const skills = [

  {
    number: "01",
    title: "Technical Skills",
    items: [
      "Basic knowledge and skills in drilling",
      "Basic knowledge and skills in grinding",
      "Basic knowledge and skills in welding"
    ]
  },

  {
    number: "02",
    title: "Communication Skills",
    items: [
      "Ability to communicate effectively",
      "Expressing ideas clearly",
      "Working with others"
    ]
  },

  {
    number: "03",
    title: "Personal Skills",
    items: [
      "Ability to work well with others",
      "Ability to manage time responsibly",
      "Hardworking and dedicated"
    ]
  }

];


// DISPLAY SKILLS

const skillsContainer =
  document.getElementById("skillsContainer");

skills.forEach(function(skill) {

  const card = document.createElement("div");

  card.classList.add("skill-card");

  const number = document.createElement("span");
  number.classList.add("skill-number");
  number.textContent = skill.number;

  const heading = document.createElement("h3");
  heading.textContent = skill.title;

  const list = document.createElement("ul");

  skill.items.forEach(function(item) {

    const listItem = document.createElement("li");

    listItem.textContent = item;

    list.appendChild(listItem);

  });

  card.appendChild(number);
  card.appendChild(heading);
  card.appendChild(list);

  skillsContainer.appendChild(card);

});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
  ".about-header, .about-content, " +
  ".skills-heading, .skill-card, " +
  ".hobbies-heading, .hobby-card, " +
  ".goals-heading, .goals-content, " +
  ".dream-quote, .contact-top, " +
  ".contact-item"
);

revealElements.forEach(function(element) {

  element.classList.add("reveal");

});


// CHECK BROWSER SUPPORT

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add("active");

        observer.unobserve(entry.target);

      }

    });

  }, {

    threshold: 0.12

  });


  revealElements.forEach(function(element) {

    observer.observe(element);

  });

} else {

  revealElements.forEach(function(element) {

    element.classList.add("active");

  });

}


// =====================================
// CHECK PROFILE PICTURES
// =====================================

document.querySelectorAll(
  ".hero-image, .about-image"
).forEach(function(image) {

  image.addEventListener("error", function() {

    console.error(
      "Picture not found! " +
      "Make sure nina.jpg is in the same folder " +
      "as index.html."
    );

  });

});
