
const projects = [
  {
    name: "Stellar Ed",
    category: "Education",
    type: "SOFTWARE",
    status: "Completed",
    description:
      "A student productivity platform for organizing assignments, tracking deadlines, and managing schoolwork.",
    technologies: ["JavaScript", "Firebase", "Web"],
    visual: "blue",
    previewTitle: "Welcome back!",
    previewDescription: "Your week at a glance."
  },
  {
    name: "Inventa",
    category: "Hardware",
    type: "ROBOTICS",
    status: "Completed",
    description:
      "A robotics platform combining custom hardware with a visual, node-based programming experience.",
    technologies: ["Hardware", "Programming", "Robotics"],
    visual: "mint",
    previewTitle: "Robotics Workspace",
    previewDescription: "Connect components. Build systems."
  },
  {
    name: "UNBOUND Engine",
    category: "Software",
    type: "DEVELOPER TOOLS",
    status: "In Development",
    description:
      "A desktop software project built with Rust and egui, exploring native application development.",
    technologies: ["Rust", "egui", "Desktop"],
    visual: "dark",
    previewTitle: "UNBOUND ENGINE",
    previewDescription: "A desktop development environment."
  },
  {
    name: "QuixBite",
    category: "Software",
    type: "WEB APPLICATION",
    status: "Project",
    description:
      "A food truck tracking concept designed to help customers discover trucks and follow their locations.",
    technologies: ["JavaScript", "Maps", "Web"],
    visual: "coral",
    previewTitle: "Find your next bite.",
    previewDescription: "Discover food trucks around you."
  },
  {
    name: "AI//LAB",
    category: "Education",
    type: "EDUCATION / AI",
    status: "Project",
    description:
      "An AI learning portal concept for students in grades 9–12, featuring LABI as its mascot.",
    technologies: ["AI", "Education", "Web"],
    visual: "lavender",
    previewTitle: "Welcome to AI//LAB",
    previewDescription: "Explore artificial intelligence."
  },
  {
    name: "Foxtrot",
    category: "Software",
    type: "SCHOOL PROJECT",
    status: "Project",
    description:
      "A QR-code scanner application created to support freshman activities.",
    technologies: ["QR Codes", "Application"],
    visual: "yellow",
    previewTitle: "Foxtrot Scanner",
    previewDescription: "Scan. Identify. Organize."
  }
];

const grid = document.getElementById("projects-grid");
const searchInput = document.getElementById("project-search");
const filters = document.getElementById("project-filters");
const count = document.getElementById("project-count");
const emptyState = document.getElementById("empty-state");
const resetButton = document.getElementById("reset-filters");

let activeFilter = "All";
let searchTerm = "";

function createPreview(project) {
  return `
    <div class="project-visual visual-${project.visual}">
      <div class="visual-window ${project.visual === "dark" ? "dark-window" : ""}">
        <div class="visual-topline">
          <span>${project.name}</span>
          <span>● ● ●</span>
        </div>

        <div class="visual-heading">${project.previewTitle}</div>
        <div class="visual-description">${project.previewDescription}</div>

        <div class="visual-blocks">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div class="visual-lines">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  `;
}

function createCard(project) {
  const tags = project.technologies
    .map(technology => `<span>${technology}</span>`)
    .join("");

  return `
    <article class="project-card">
      ${createPreview(project)}

      <div class="project-info">
        <div class="project-card-meta">
          <span>${project.type}</span>
          <span class="project-status">${project.status}</span>
        </div>

        <h3>${project.name}</h3>
        <p>${project.description}</p>

        <div class="project-tags">
          ${tags}
        </div>

        <div class="project-card-footer">
          <span>${project.category.toUpperCase()}</span>
          <span>PROJECT DETAILS COMING SOON</span>
        </div>
      </div>
    </article>
  `;
}

function renderProjects() {
  const filteredProjects = projects.filter(project => {
    const matchesCategory =
      activeFilter === "All" || project.category === activeFilter;

    const searchableText = [
      project.name,
      project.category,
      project.type,
      project.description,
      ...project.technologies
    ].join(" ").toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filteredProjects.map(createCard).join("");

  count.textContent =
    `${filteredProjects.length} ${filteredProjects.length === 1 ? "PROJECT" : "PROJECTS"}`;

  emptyState.hidden = filteredProjects.length !== 0;
  grid.hidden = filteredProjects.length === 0;
}

// CATEGORY FILTERS
filters.addEventListener("click", event => {
  const button = event.target.closest(".filter-button");

  if (!button) return;

  activeFilter = button.dataset.filter;

  filters.querySelectorAll(".filter-button").forEach(filter => {
    filter.classList.toggle("active", filter === button);
  });

  renderProjects();
});

// SEARCH
searchInput.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProjects();
});

// RESET
resetButton.addEventListener("click", () => {
  activeFilter = "All";
  searchTerm = "";
  searchInput.value = "";

  filters.querySelectorAll(".filter-button").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === "All");
  });

  renderProjects();
});

// INITIAL RENDER
renderProjects();
