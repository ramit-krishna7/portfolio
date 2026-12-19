var navLinks = document.getElementById("navLinks");
var menuBtn = document.getElementById("menuBtn");
var themeBtn = document.getElementById("themeBtn");
var topBtn = document.getElementById("topBtn");
var photo = document.getElementById("photo");
var photoText = document.getElementById("photoText");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

var allLinks = document.querySelectorAll("#navLinks a");
for (var i = 0; i < allLinks.length; i++) {
  allLinks[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "☀️";
    localStorage.setItem("theme", "light");
  } else {
    themeBtn.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  }
});

function showInitials() {
  photo.style.display = "none";
  photoText.style.display = "flex";
}

photo.addEventListener("error", showInitials);

if (photo.complete && photo.naturalWidth === 0) {
  showInitials();
}

var words = [
  "Aspiring AI / ML Engineer",
  "Future Data Analyst",
  "B.Tech CSE Student",
  "Python and Web Developer"
];
var wordIndex = 0;
var letterIndex = 0;
var removing = false;
var typingSpan = document.getElementById("typing");

function typeText() {
  var word = words[wordIndex];

  if (removing) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typingSpan.textContent = word.substring(0, letterIndex);

  var speed = removing ? 40 : 90;

  if (!removing && letterIndex === word.length) {
    removing = true;
    speed = 1500;
  } else if (removing && letterIndex === 0) {
    removing = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeText, speed);
}

typeText();

var sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {
  var y = window.scrollY;

  if (y > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }

  var current = "home";
  for (var i = 0; i < sections.length; i++) {
    if (y >= sections[i].offsetTop - 150) {
      current = sections[i].id;
    }
  }

  for (var j = 0; j < allLinks.length; j++) {
    allLinks[j].classList.remove("active");
    if (allLinks[j].getAttribute("href") === "#" + current) {
      allLinks[j].classList.add("active");
    }
  }
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

var revealItems = document.querySelectorAll(".reveal");

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealItems.forEach(function (item) {
  observer.observe(item);
});

var filterButtons = document.querySelectorAll(".filter");
var projects = document.querySelectorAll(".project");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    button.classList.add("active");

    var type = button.getAttribute("data-type");

    projects.forEach(function (project) {
      if (type === "all" || project.getAttribute("data-type") === type) {
        project.classList.remove("hide");
      } else {
        project.classList.add("hide");
      }
    });
  });
});

var form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();
  var valid = true;

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("messageError").textContent = "";
  document.getElementById("done").textContent = "";

  if (name.length < 2) {
    document.getElementById("nameError").textContent = "Please enter your name";
    valid = false;
  }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Please enter a valid email";
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById("messageError").textContent = "Message is too short";
    valid = false;
  }

  if (!valid) {
    return;
  }

  var subject = encodeURIComponent("Message from " + name);
  var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");

  window.location.href = "mailto:ramitkrishna334@gmail.com?subject=" + subject + "&body=" + body;

  document.getElementById("done").textContent = "Opening your email app, thank you!";
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();