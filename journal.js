
const journalEntries = [
  {
    id: "first-entry",
    title: "Welcome to my development journal",
    category: "Behind the Scenes",
    date: "Add publication date",
    readTime: "2 min read",
    status: "Starter template",
    featured: true,
    color: "blue",
    excerpt:
      "A place to document more than just finished projects. Here I'll share the experiments, decisions, challenges, and lessons that happen along the way.",
    tags: ["Journal", "Introduction"],
    content:
      "Use this entry to introduce the journal in your own words. Explain what you want to document, what readers can expect, and why you decided to share your development process."
  },
  {
    id: "learning-new-tools",
    title: "Learning something new, one tool at a time",
    category: "Learning",
    date: "Add publication date",
    readTime: "3 min read",
    status: "Starter template",
    featured: false,
    color: "mint",
    excerpt:
      "A place to write about a language, framework, or tool you're exploring and what you've learned from using it.",
    tags: ["Learning", "Programming"],
    content:
      "Write about the technology you're learning, why you chose it, what resources helped, and what you want to try next."
  },
  {
    id: "project-build-log",
    title: "Inside the build: turning an idea into a project",
    category: "Development",
    date: "Add publication date",
    readTime: "4 min read",
    status: "Starter template",
    featured: false,
    color: "coral",
    excerpt:
      "Document the process behind one of your projects: the original idea, important decisions, problems, and what changed during development.",
    tags: ["Build Log", "Projects"],
    content:
      "Use this entry as a project build log. Include the original goal, your plan, implementation notes, debugging discoveries, testing results, and next steps."
  }
];

const grid = document.getElementById("journal-grid");
const searchInput = document.getElementById("journal-search");
const filters = document.getElementById("journal-filters");
const count = document.getElementById("entry-count");
const emptyState = document.getElementById("empty-state");
const resetButton = document.getElementById("reset-journal");
const featuredContainer = document.getElementById("featured-entry");

let activeFilter = "All";
let searchTerm = "";

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderFeatured() {
  const featured = journalEntries.find(entry => entry.featured);

  if (!featured) {
    document.getElementById("featured-section").hidden = true;
    return;
  }

  featuredContainer.innerHTML = `
    <div class="featured-art ${escapeHTML(featured.color)}">
      <div class="featured-art-inner">
        <div class="art-topline">
          <span>CODE IS LIFE.</span>
          <span>NOTEBOOK / 01</span>
        </div>
        <div class="art-big-text">Ideas →<br>Experiments →<br>Learning.</div>
        <div class="art-lines">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>

    <div class="featured-content">
      <div class="entry-meta">
        <span class="entry-category">${escapeHTML(featured.category.toUpperCase())}</span>
        <span>${escapeHTML(featured.date)}</span>
        <span>${escapeHTML(featured.readTime)}</span>
      </div>

      <h2>${escapeHTML(featured.title)}</h2>
      <p>${escapeHTML(featured.excerpt)}</p>

      <div class="journal-tags">
        ${featured.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}
      </div>

      <p class="read-time">${escapeHTML(featured.status)}</p>
    </div>
  `;
}

function createEntryCard(entry) {
  const tags = entry.tags
    .map(tag => `<span>${escapeHTML(tag)}</span>`)
    .join("");

  return `
    <article class="journal-card">
      <div class="journal-card-top">
        <span class="journal-card-category">
          ${escapeHTML(entry.category.toUpperCase())}
        </span>
        <span class="journal-card-date">
          ${escapeHTML(entry.date)}
        </span>
      </div>

      <h3>${escapeHTML(entry.title)}</h3>

      <p>${escapeHTML(entry.excerpt)}</p>

      <div class="journal-card-bottom">
        <div class="journal-tags">${tags}</div>
        <span class="read-time">${escapeHTML(entry.status)}</span>
      </div>
    </article>
  `;
}

function renderEntries() {
  const visibleEntries = journalEntries.filter(entry => {
    const matchesCategory =
      activeFilter === "All" || entry.category === activeFilter;

    const searchableContent = [
      entry.title,
      entry.category,
      entry.excerpt,
      entry.content,
      ...entry.tags
    ].join(" ").toLowerCase();

    const matchesSearch = searchableContent.includes(searchTerm);

    // The featured entry is displayed separately.
    return matchesCategory && matchesSearch && !entry.featured;
  });

  grid.innerHTML = visibleEntries.map(createEntryCard).join("");

  count.textContent =
    `${visibleEntries.length} ${visibleEntries.length === 1 ? "ENTRY" : "ENTRIES"}`;

  emptyState.hidden = visibleEntries.length > 0;
  grid.hidden = visibleEntries.length === 0;
}

filters.addEventListener("click", event => {
  const button = event.target.closest(".filter-button");

  if (!button) return;

  activeFilter = button.dataset.filter;

  filters.querySelectorAll(".filter-button").forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle("active", selected);
    filter.setAttribute("aria-pressed", String(selected));
  });

  renderEntries();
});

searchInput.addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderEntries();
});

resetButton.addEventListener("click", () => {
  activeFilter = "All";
  searchTerm = "";
  searchInput.value = "";

  filters.querySelectorAll(".filter-button").forEach(button => {
    const selected = button.dataset.filter === "All";
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  renderEntries();
});

renderFeatured();
renderEntries();
