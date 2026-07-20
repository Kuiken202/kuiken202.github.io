const CURRENT_PAGE = document.body.dataset.page || "home";

const TIMELINE = [
  {
    year: "2024",
    title: "Started Software Engineering",
    desc: "Enrolled at UNASAT, beginning my journey into software engineering, programming fundamentals, and web technologies.",
  },
  {
    year: "2025",
    title: "First Web Projects",
    desc: "Completed foundational HTML and CSS projects, learning how to build, style, and structure responsive web pages.",
  },
  {
    year: "2026",
    title: "Database and Cybersecurity",
    desc: "Learned the fundamentals of relational databases with SQL while exploring networking concepts and basic cybersecurity principles.",
  },
  {
    year: "2026+",
    title: "Continuing the Journey",
    desc: "Continuing to learn, improve my skills, and work toward becoming a software engineer who creates meaningful digital experiences.",
  },
];

const SUBJECTS = [
  { name: "HTML", icon: '<i class="fa-solid fa-globe"></i>', desc: "Semantic markup and document structure" },
  { name: "CSS", icon: '<i class="fa-solid fa-paint-brush"></i>', desc: "Visual design, layouts and animations" },
  { name: "JavaScript", icon: '<i class="fa-solid fa-bolt"></i>', desc: "Dynamic behavior and interactivity" },
  { name: "TypeScript", icon: '<i class="fa-solid fa-cube"></i>', desc: "Type-safe JavaScript development" },
  { name: "SQL", icon: '<i class="fa-solid fa-database"></i>', desc: "Database querying and management" },
  { name: "Software Engineering", icon: '<i class="fa-solid fa-gears"></i>', desc: "SDLC, patterns and methodologies" },
  { name: "Networking", icon: '<i class="fa-solid fa-link"></i>', desc: "Network protocols and infrastructure" },
  { name: "Cyber Security", icon: '<i class="fa-solid fa-lock"></i>', desc: "Security principles and best practices" },
  { name: "Database Design", icon: '<i class="fa-solid fa-server"></i>', desc: "ER modelling and normalization" },
  { name: "Web Development", icon: '<i class="fa-solid fa-laptop-code"></i>', desc: "Full-stack web technologies" },
];

const TECH_SKILLS = [
  { name: "HTML", level: 65 },
  { name: "CSS", level: 70 },
  { name: "JavaScript", level: 60 },
  { name: "TypeScript", level: 60 },
  { name: "SQL", level: 65 },
  { name: "Git", level: 60 },
  { name: "Visual Studio Code", level: 60 },
];

const SOFT_SKILLS = [
  "Problem Solving",
  "Creativity",
  "Communication",
  "Attention to Detail",
  "Teamwork",
  "Adaptability",
];

const PROJECTS = [
  {
    id: "portfolio",
    title: "Portfolio Website",
    desc: "A personal portfolio website built with HTML, CSS and modern design principles to showcase academic work and creative projects.",
    tags: ["HTML", "CSS", "Design"],
    img: "1461749280684-dccba630e2f6",
  },
  {
    id: "ts",
    title: "TypeScript Exercises",
    desc: "Type-safe implementations of common algorithms and data structures using TypeScript's static typing system.",
    tags: ["TypeScript", "Algorithms"],
    img: "1516116216624-53e697fedbea",
  },
];

const JEWELRY = [
  { id: "img/armband1.jpeg", title: "Rosegold Beaded Bracelet", desc: "Handcrafted rosegold bracelet." },
  { id: "img/armband2.jpeg", title: "Blue Beaded Bracelet", desc: "Handcrafted blue beaded bracelet." },
  { id: "img/armband3.jpeg", title: "Beaded Bracelet", desc: "Handcrafted beaded bracelet." },
  { id: "img/armband4.jpeg", title: "Beaded Bracelet", desc: "Handcrafted beaded bracelet." },
  { id: "img/armband5.jpeg", title: "Beaded Bracelet", desc: "Handcrafted beaded bracelet." },
  { id: "img/flowerketting1.jpeg", title: "Flower Necklace", desc: "Handcrafted flower necklace." },
  { id: "img/houtenarmbandset.jpeg", title: "Wooden Beaded Bracelet", desc: "Set From wooden beads." },
  { id: "img/ketting2.jpeg", title: "Fairy Necklace", desc: "Handcrafted fairy necklace." },
];

const FEATURE_CARDS = [
  {
    icon: '<i class="fa-solid fa-computer"></i>',
    title: "Software Engineering",
    desc: "Learning to build clean, functional, and user-friendly web applications while continuously improving my skills and exploring modern web technologies.",
  },
  {
    icon: '<i class="fa-solid fa-gem"></i>',
    title: "Jewellery Design",
    desc: "Creating handcrafted pieces from beads and wire, each one a small act of creativity, patience, and precision.",
  },
  {
    icon: '<i class="fa-solid fa-book"></i>',
    title: "Continuous Learning",
    desc: "Embracing every opportunity to grow, from mastering new frameworks to deepening design and craft.",
  },
];

const ui = {
  header: document.getElementById("siteHeader"),
  menuToggle: document.getElementById("menuToggle"),
  menuIcon: document.getElementById("menuIcon"),
  mobileMenu: document.getElementById("mobileMenu"),
  navLinks: Array.from(document.querySelectorAll(".nav-link, .mobile-link")),
  techSkills: document.getElementById("techSkills"),
  softSkills: document.getElementById("softSkills"),
  timelineList: document.getElementById("timelineList"),
  subjectsGrid: document.getElementById("subjectsGrid"),
  projectsGrid: document.getElementById("projectsGrid"),
  galleryGrid: document.getElementById("galleryGrid"),
  featureCards: document.getElementById("featureCards"),
  lightbox: document.getElementById("lightbox"),
  lightboxImage: document.getElementById("lightboxImage"),
  lightboxTitle: document.getElementById("lightboxTitle"),
  lightboxDesc: document.getElementById("lightboxDesc"),
  lightboxClose: document.getElementById("lightboxClose"),
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderFeatureCards() {
  if (!ui.featureCards) return;
  ui.featureCards.innerHTML = FEATURE_CARDS.map(
    (item) => `
      <article class="feature-card">
        <div class="feature-icon">${item.icon}</div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </article>
    `
  ).join("");
}

function renderTimeline() {
  if (!ui.timelineList) return;
  ui.timelineList.innerHTML = TIMELINE.map(
    (item) => `
      <article class="timeline-item">
        <div class="timeline-year">${escapeHtml(item.year)}</div>
        <div class="timeline-card">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      </article>
    `
  ).join("");
}

function renderSubjects() {
  if (!ui.subjectsGrid) return;
  ui.subjectsGrid.innerHTML = SUBJECTS.map(
    (subject) => `
      <article class="subject-card">
        <div class="subject-icon">${subject.icon}</div>
        <h4>${escapeHtml(subject.name)}</h4>
        <p>${escapeHtml(subject.desc)}</p>
      </article>
    `
  ).join("");
}

function renderTechSkills() {
  if (!ui.techSkills) return;
  ui.techSkills.innerHTML = TECH_SKILLS.map(
    (skill) => `
      <article class="skill" data-level="${skill.level}">
        <div class="skill-row">
          <span>${escapeHtml(skill.name)}</span>
          <span>${skill.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill"></div>
        </div>
      </article>
    `
  ).join("");
}

function renderSoftSkills() {
  if (!ui.softSkills) return;
  ui.softSkills.innerHTML = SOFT_SKILLS.map(
    (skill) => `<span class="soft-skill">✦ ${escapeHtml(skill)}</span>`
  ).join("");
}

function renderProjects() {
  if (!ui.projectsGrid) return;
  ui.projectsGrid.innerHTML = PROJECTS.map(
    (project) => `
      <article class="project-card">
        <img
          class="project-image"
          src="https://images.unsplash.com/photo-${project.img}?w=600&h=360&fit=crop&auto=format"
          alt="${escapeHtml(project.title)}"
          loading="lazy"
        />
        <div class="project-copy">
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.desc)}</p>
          <div class="tags">
            ${project.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </div>
      </article>
    `
  ).join("");
}

function openLightbox(item) {
  if (!ui.lightbox || !ui.lightboxImage || !ui.lightboxTitle || !ui.lightboxDesc) return;

  ui.lightboxImage.src = item.id;
  ui.lightboxImage.alt = item.title;
  ui.lightboxTitle.textContent = item.title;
  ui.lightboxDesc.textContent = item.desc;
  ui.lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!ui.lightbox || !ui.lightboxImage) return;

  ui.lightbox.classList.add("hidden");
  ui.lightboxImage.src = "";
  document.body.style.overflow = "";
}

function renderGallery() {
  if (!ui.galleryGrid) return;

  ui.galleryGrid.innerHTML = JEWELRY.map(
    (item, i) => `
      <article class="gallery-item ${i % 5 === 0 ? "tall" : "square"}" data-id="${item.id}">
        <img
          src="${item.id}"
          alt="${escapeHtml(item.title)}"
          loading="lazy"
        />
        <div class="gallery-overlay">
          <div>
            <p>🔍</p>
            <small>${escapeHtml(item.title)}</small>
          </div>
        </div>
      </article>
    `
  ).join("");

  ui.galleryGrid.querySelectorAll(".gallery-item").forEach((node) => {
    node.addEventListener("click", () => {
      const id = node.getAttribute("data-id");
      const selected = JEWELRY.find((item) => item.id === id);
      if (selected) openLightbox(selected);
    });
  });
}

function updateNavState() {
  ui.navLinks.forEach((link) => {
    const page = link.getAttribute("data-page");
    if (!page) return;
    link.classList.toggle("active", page === CURRENT_PAGE);
  });
}

function closeMenu() {
  if (!ui.mobileMenu || !ui.menuToggle || !ui.menuIcon) return;
  ui.mobileMenu.classList.add("hidden");
  ui.menuToggle.setAttribute("aria-expanded", "false");
  ui.menuIcon.textContent = "☰";
}

function animateSkillBars() {
  const skillElements = Array.from(document.querySelectorAll(".skill"));

  skillElements.forEach((element, index) => {
    const fill = element.querySelector(".skill-fill");
    const level = Number(element.getAttribute("data-level"));
    if (!fill || Number.isNaN(level)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setTimeout(() => {
          fill.style.width = `${level}%`;
        }, index * 80);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(element);
  });
}

function bindEvents() {
  if (ui.header) {
    window.addEventListener("scroll", () => {
      ui.header.classList.toggle("scrolled", window.scrollY > 24);
    });
  }

  if (ui.menuToggle && ui.mobileMenu && ui.menuIcon) {
    ui.menuToggle.addEventListener("click", () => {
      const open = ui.mobileMenu.classList.contains("hidden");
      ui.mobileMenu.classList.toggle("hidden", !open);
      ui.menuToggle.setAttribute("aria-expanded", String(open));
      ui.menuIcon.textContent = open ? "✕" : "☰";
    });
  }

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  if (ui.lightbox) {
    ui.lightbox.addEventListener("click", (event) => {
      if (event.target === ui.lightbox) {
        closeLightbox();
      }
    });
  }

  if (ui.lightboxClose) {
    ui.lightboxClose.addEventListener("click", closeLightbox);
  }

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && ui.lightbox && !ui.lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });
}

function bootstrap() {
  renderFeatureCards();
  renderTimeline();
  renderSubjects();
  renderTechSkills();
  renderSoftSkills();
  renderProjects();
  renderGallery();

  updateNavState();
  bindEvents();

  if (CURRENT_PAGE === "skills") {
    animateSkillBars();
  }
}

bootstrap();
