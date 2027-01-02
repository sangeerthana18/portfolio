console.log("script.js is running");


const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

menuToggle.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",isOpen);
});


const projects = [
  {
    title: "Personal Portfolio Website",
    description: "A one-page portfolio built with semantic HTML, CSS and JavaScript.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "https://github.com/sangeerthana18/portfolio"
  },
  {
    title: "Python Calculator",
    description: "A command-line calculator with input validation and error handling.",
    tags: ["Python"],
    link: "https://github.com/sangeerthana18/python-calculator"
  },
  {
    title: "Python To-Do List",
    description: "A command-line task manager to add, complete and delete tasks.",
    tags: ["Python"],
    link: "https://github.com/sangeerthana18/python-todo"
  }
];

const container = document.querySelector("#project-list");

function renderProjects(list) {
  const cards = list.map(function (project) {
    return `
      <article class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank" rel="noopener">View Project</a>
      </article>
    `;
  });
  container.innerHTML = cards.join("");
}

// ---------- Filter buttons ----------
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selected = button.dataset.filter;

    if (selected === "All") {
      renderProjects(projects);
    } else {
      const filtered = projects.filter(function (project) {
        return project.tags.includes(selected);
      });
      renderProjects(filtered);
    }
  });
});

renderProjects(projects);


const repoList = document.querySelector("#repo-list");
const repoLoading = document.querySelector("#repo-loading");

function renderRepos(repos) {
  const cards = repos.map(function (repo) {
    return `
      <article class="repo-card">
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description yet"}</p>
        <p class="repo-meta">${repo.language || "Not specified"} \u00B7 \u2605 ${repo.stargazers_count}</p>
        <a href="${repo.html_url}" target="_blank" rel="noopener">View on GitHub</a>
      </article>
    `;
  });
  repoList.innerHTML = cards.join("");
}

async function loadRepos() {
  try {
    const response = await fetch("https://api.github.com/users/sangeerthana18/repos");

    if (!response.ok) {
      throw new Error("GitHub returned status " + response.status);
    }

    const repos = await response.json();

    repos.sort(function (a, b) {
      return new Date(b.updated_at) - new Date(a.updated_at);
    });

    renderRepos(repos);
  } catch (error) {
    console.error(error);
    repoList.innerHTML = `<p class="repo-error">Sorry, the repositories could not be loaded right now. Please try again later.</p>`;
  } finally {
    repoLoading.remove();
  }
}

loadRepos();

const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    themeToggle.textContent = "Dark mode";
  }
}

applyTheme(localStorage.getItem("theme"));

themeToggle.addEventListener("click", function () {
  const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(newTheme);
  localStorage.setItem("theme", newTheme);
});

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");

function setError(input, message) {
  document.querySelector("#" + input.id + "-error").textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  document.querySelector("#" + input.id + "-error").textContent = "";
  input.removeAttribute("aria-invalid");
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  
  [nameInput, emailInput, messageInput].forEach(clearError);
  formStatus.textContent = "";
  formStatus.className = "form-status";

  let firstInvalid = null;

  
  if (nameInput.value.trim() === "") {
    setError(nameInput, "Please enter your name.");
    firstInvalid = firstInvalid || nameInput;
  }

  
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailValue === "") {
    setError(emailInput, "Please enter your email address.");
    firstInvalid = firstInvalid || emailInput;
  } else if (!emailPattern.test(emailValue)) {
    setError(emailInput, "Please enter a valid email address, like name@example.com.");
    firstInvalid = firstInvalid || emailInput;
  }

  
  const messageValue = messageInput.value.trim();
  if (messageValue === "") {
    setError(messageInput, "Please write a message.");
    firstInvalid = firstInvalid || messageInput;
  } else if (messageValue.length < 20) {
    setError(messageInput, "Your message must be at least 20 characters. You have written " + messageValue.length + ".");
    firstInvalid = firstInvalid || messageInput;
  }

  // If anything is wrong: show a summary, focus the first bad field, keep the typed text
  if (firstInvalid) {
    formStatus.textContent = "Please fix the errors above and try again.";
    formStatus.className = "form-status error";
    firstInvalid.focus();
    return; 
  }
   
  formStatus.textContent = "Thank you! Your message was submitted successfully.";
  formStatus.className = "form-status success";
  contactForm.reset();
});
