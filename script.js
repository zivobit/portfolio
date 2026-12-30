"use strict";

/* =====================================
   DEMO PORTFOLIO DATA
===================================== */

const skills = [
    ["🌐", "HTML5"],
    ["🎨", "CSS3"],
    ["🟨", "JavaScript"],
    ["🐘", "PHP"],
    ["🗄️", "MySQL"],
    ["⚙️", "REST API"],
    ["🐙", "Git"],
    ["◉", "GitHub"],
    ["🔐", "Web Security"],
    ["📱", "Responsive Design"]
];

const projects = [

    {
        title: "SecureVault",
        category: "Backend Development",
        description:
            "A secure digital content management concept with protected access and download management.",
        image:
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900&auto=format&fit=crop&q=85",
        tags: ["PHP", "MySQL", "Security"],
        url: "#contact"
    },

    {
        title: "Analytics Dashboard",
        category: "Web Application",
        description:
            "A modern analytics dashboard concept with visual statistics, data cards and reports.",
        image:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=85",
        tags: ["JavaScript", "CSS", "API"],
        url: "#contact"
    },

    {
        title: "Zivobit",
        category: "Digital Agency",
        description:
            "A digital solutions agency concept for web development and online business services.",
        image:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=85",
        tags: ["HTML", "CSS", "JavaScript"],
        url: "#contact"
    },

    {
        title: "E-Commerce Platform",
        category: "E-Commerce",
        description:
            "An online digital product marketplace concept with product listings and shopping workflows.",
        image:
            "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&auto=format&fit=crop&q=85",
        tags: ["PHP", "MySQL", "JavaScript"],
        url: "#contact"
    },

    {
        title: "Cloud Management",
        category: "Infrastructure",
        description:
            "A clean cloud infrastructure interface concept for managing services and resources.",
        image:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop&q=85",
        tags: ["API", "Backend", "Cloud"],
        url: "#contact"
    },

    {
        title: "Creative Portfolio",
        category: "Web Design",
        description:
            "A minimalist portfolio design with responsive layouts and elegant interactions.",
        image:
            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=85",
        tags: ["HTML", "CSS", "UI/UX"],
        url: "#contact"
    }

];


/* =====================================
   SAFE DOM ELEMENT CREATION
===================================== */

function element(tag, className, text) {

    const el = document.createElement(tag);

    if (className) {
        el.className = className;
    }

    if (text !== undefined) {
        el.textContent = text;
    }

    return el;
}


/* =====================================
   RENDER SKILLS
===================================== */

function renderSkills() {

    const grid = document.getElementById("skillsGrid");

    const fragment = document.createDocumentFragment();

    skills.forEach(([icon, name]) => {

        const item = element("div", "skill");

        item.append(
            element("span", "", icon),
            element("span", "", name)
        );

        fragment.appendChild(item);

    });

    grid.replaceChildren(fragment);
}


/* =====================================
   VALIDATE EXTERNAL URL
===================================== */

function safeUrl(value) {

    try {

        const url = new URL(value, window.location.href);

        if (
            url.protocol === "https:" ||
            (
                url.protocol === "http:" &&
                url.origin === window.location.origin
            )
        ) {
            return url;
        }

    } catch (error) {
        return null;
    }

    return null;
}


/* =====================================
   RENDER PROJECTS
===================================== */

function renderProjects() {

    const grid = document.getElementById("projectGrid");

    const fragment = document.createDocumentFragment();

    projects.forEach(project => {

        const card = element("article", "project-card");

        const imageBox = element("div", "project-image");

        const image = document.createElement("img");

        const imageUrl = safeUrl(project.image);

        if (imageUrl) {
            image.src = imageUrl.href;
            image.alt = project.title + " project preview";
            image.loading = "lazy";
            image.referrerPolicy = "no-referrer";
        }

        imageBox.appendChild(image);

        const type = element(
            "span",
            "project-type",
            project.category
        );

        imageBox.appendChild(type);

        const content = element("div", "project-content");

        content.appendChild(
            element("h3", "", project.title)
        );

        content.appendChild(
            element("p", "", project.description)
        );

        const tags = element("div", "project-tags");

        project.tags.forEach(tag => {
            tags.appendChild(element("span", "", tag));
        });

        content.appendChild(tags);

        const link = element(
            "a",
            "project-link",
            "View Project ↗"
        );

        const target = safeUrl(project.url);

        link.href = target ? target.href : "#contact";

        if (target && target.origin !== location.origin) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        content.appendChild(link);

        card.append(imageBox, content);

        fragment.appendChild(card);

    });

    grid.replaceChildren(fragment);
}


/* =====================================
   MOBILE MENU
===================================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const open = navLinks.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(open));

    menuBtn.textContent = open ? "×" : "☰";

});

navLinks.addEventListener("click", event => {

    if (event.target.closest("a")) {

        navLinks.classList.remove("open");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});


/* =====================================
   SCROLL ANIMATION
===================================== */

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                obs.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });

    revealItems.forEach(item => observer.observe(item));

} else {

    revealItems.forEach(item => item.classList.add("visible"));

}


/* =====================================
   FOOTER YEAR
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================
   INITIALIZE WEBSITE
===================================== */

renderSkills();
renderProjects();

