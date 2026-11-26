
// Projects

const projectsGrid = document.querySelector("#projects-grid");
const template = document.querySelector("#project-template");
const filterButtons = document.querySelectorAll(".filter-btn");


function renderProjects(items) {
    projectsGrid.replaceChildren();

    items.forEach(project => {
        const card = template.content.cloneNode(true);

        card.querySelector(".project-card")
            .style.setProperty("--project-color", project.color);

        card.querySelector(".project-icon").textContent =
            project.icon;

        card.querySelector(".project-index").textContent =
            String(project.id).padStart(2, "0");

        card.querySelector(".project-title").textContent =
            project.title;

        card.querySelector(".project-description").textContent =
            project.description;

        card.querySelector(".project-category").textContent =
            project.categoryName;

        const technologies = card.querySelector(
            ".project-technologies"
        );

        project.technologies.forEach(technology => {
            const tag = document.createElement("span");
            tag.textContent = technology;
            technologies.appendChild(tag);
        });

        const link = card.querySelector(".project-link");

        if (project.link) {
            link.href = project.link;
            link.hidden = false;
        } else {
            link.hidden = true;
        }

        const github = card.querySelector(".project-code");

        if (project.github) {
            github.href = project.github;
            github.hidden = false;
        } else {
            github.hidden = true;
        }

        projectsGrid.appendChild(card);
    });
}



// Project filters

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(item => {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        const category = button.dataset.category;

        const filteredProjects = category === "all"
            ? projects
            : projects.filter(project =>
                project.category === category
            );

        renderProjects(filteredProjects);
    });
});


// Light and dark mode

const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    const isLight = theme === "light";

    document.body.classList.toggle("light", isLight);

    themeToggle.textContent = isLight ? "☾" : "☀";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "تفعيل الوضع الداكن" : "تفعيل الوضع الفاتح"
    );
}

let savedTheme = "dark";

try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
    console.warn("Theme storage is unavailable.");
}

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("light")
        ? "dark"
        : "light";

    applyTheme(newTheme);

    try {
        localStorage.setItem("portfolio-theme", newTheme);
    } catch (error) {
        console.warn("Theme could not be saved.");
    }
});


// Dynamic greeting

const greeting = document.querySelector("#greeting");
const hour = new Date().getHours();

if (hour >= 5 && hour < 12) {
    greeting.textContent = "صباح الإبداع، أهلًا بك في عالمي الرقمي";
} else if (hour >= 12 && hour < 18) {
    greeting.textContent = "مساء الإنجاز، أهلًا بك في عالمي الرقمي";
} else {
    greeting.textContent = "مساء الأفكار، أهلًا بك في عالمي الرقمي";
}


// Back to top

const backToTop = document.querySelector("#back-to-top");

window.addEventListener("scroll", () => {
    backToTop.hidden = window.scrollY < 400;
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Scroll reveal

const sections = document.querySelectorAll(".section");

if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08
    });

    sections.forEach(section => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}
