// ==========================================
// SAMPLE DATA
// Replace these sample arrays with Supabase
// data when the backend is ready.
// ==========================================

let projects = [
  {
    id: 1,
    name: "Stellar Ed",
    description:
      "A student-focused platform for organizing assignments, deadlines, and study sessions.",
    status: "Published",
    color: "blue",
    tech: ["JavaScript", "Firebase"],
    thumbnailHtml: "",
    thumbnailCss: "",
    url: "",
  },
  {
    id: 2,
    name: "Inventa",
    description:
      "A robotics platform combining custom hardware with visual node-based programming.",
    status: "Published",
    color: "yellow",
    tech: ["Hardware", "Programming"],
    thumbnailHtml: "",
    thumbnailCss: "",
    url: "",
  },
  {
    id: 3,
    name: "UNBOUND Engine",
    description: "A cross-platform desktop engine built with Rust and egui.",
    status: "In Progress",
    color: "mint",
    tech: ["Rust", "egui"],
    thumbnailHtml: "",
    thumbnailCss: "",
    url: "",
  },
  {
    id: 4,
    name: "QuixBite",
    description:
      "A food truck tracking concept designed to make finding local food easier.",
    status: "Planning",
    color: "lavender",
    tech: ["JavaScript", "Maps"],
    thumbnailHtml: "",
    thumbnailCss: "",
    url: "",
  },
];

let entries = [
  {
    id: 1,
    title: "Welcome to my development journal",
    excerpt:
      "A place to document what I'm learning, building, and figuring out along the way.",
    category: "Behind the Scenes",
    status: "Published",
    date: "2026-12-01",
  },
  {
    id: 2,
    title: "Learning something new, one tool at a time",
    excerpt: "Exploring new technologies and expanding my development toolbox.",
    category: "Learning",
    status: "Published",
    date: "2026-12-05",
  },
  {
    id: 3,
    title: "Inside the build: turning an idea into a project",
    excerpt: "A look at the decisions and experiments behind making software.",
    category: "Development",
    status: "Published",
    date: "2026-12-10",
  },
];

let messages = [
  {
    id: 1,
    name: "Alex Morgan",
    email: "alex@example.com",
    subject: "Project collaboration",
    body: "Hey! I came across your portfolio and really liked your work. I'd love to talk about a possible project collaboration.",
    date: "2026-12-11",
    read: false,
  },
  {
    id: 2,
    name: "Taylor Lee",
    email: "taylor@example.com",
    subject: "Question about Inventa",
    body: "I saw your Inventa project and was curious about how you approached the hardware and software integration. Would love to learn more!",
    date: "2026-12-10",
    read: false,
  },
];

let activity = [
  {
    title: "Portfolio workspace created",
    description: "Your admin dashboard is ready for customization.",
    date: "Just now",
  },
  {
    title: "Project collection initialized",
    description: "Your existing projects have been added as sample records.",
    date: "Today",
  },
  {
    title: "Journal collection initialized",
    description: "Your journal entries are ready to manage.",
    date: "Today",
  },
];

let selectedMessageId = null;
let editingProjectId = null;

// ==========================================
// HELPERS
// ==========================================

const $ = (selector) => document.querySelector(selector);

const escapeHTML = (value = "") => {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
};

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function shortDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  if (Number.isNaN(date.getTime())) {
    return { day: "—", month: "—" };
  }

  return {
    day: date.getDate(),
    month: date.toLocaleDateString("en-US", { month: "short" }),
  };
}

function getStatusClass(status) {
  return status.toLowerCase().replace(/\s+/g, "-");
}

function getUnreadCount() {
  return messages.filter((message) => !message.read).length;
}

function getInitial(name) {
  return name.trim().charAt(0).toUpperCase() || "?";
}

function addActivity(title, description) {
  activity.unshift({
    title,
    description,
    date: "Just now",
  });

  activity = activity.slice(0, 8);
}

// ==========================================
// NAVIGATION
// ==========================================

const navButtons = document.querySelectorAll("[data-view]");
const views = document.querySelectorAll(".dashboard-view");

function showView(viewName) {
  views.forEach((view) => {
    view.classList.toggle("active", view.id === `view-${viewName}`);
  });

  navButtons.forEach((button) => {
    const isActive = button.dataset.view === viewName;
    button.classList.toggle("active", isActive);

    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  const titles = {
    overview: "Overview",
    projects: "Projects",
    journal: "Journal",
    messages: "Messages",
  };

  $("#topbar-page").textContent = titles[viewName] || "Dashboard";

  closeSidebar();

  if (viewName === "projects") renderProjects();
  if (viewName === "journal") renderJournal();
  if (viewName === "messages") renderMessages();
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showView(button.dataset.view);
  });
});

document.querySelectorAll("[data-view-link]").forEach((button) => {
  button.addEventListener("click", () => {
    showView(button.dataset.viewLink);
  });
});

// ==========================================
// MOBILE SIDEBAR
// ==========================================

const sidebar = $("#sidebar");
const mobileMenu = $("#mobile-menu");

function closeSidebar() {
  sidebar.classList.remove("open");
  mobileMenu.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-label", "Open navigation");
}

mobileMenu.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("open");

  mobileMenu.setAttribute("aria-expanded", String(isOpen));
  mobileMenu.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation",
  );
});

document.addEventListener("click", (event) => {
  if (
    window.innerWidth <= 850 &&
    sidebar.classList.contains("open") &&
    !sidebar.contains(event.target) &&
    !mobileMenu.contains(event.target)
  ) {
    closeSidebar();
  }
});

// ==========================================
// OVERVIEW
// ==========================================

function renderStats() {
  $("#stat-projects").textContent = String(projects.length).padStart(2, "0");

  $("#stat-journal").textContent = String(
    entries.filter((entry) => entry.status === "Published").length,
  ).padStart(2, "0");

  $("#stat-progress").textContent = String(
    projects.filter((project) => project.status === "In Progress").length,
  ).padStart(2, "0");

  $("#stat-messages").textContent = String(getUnreadCount()).padStart(2, "0");

  $("#project-nav-count").textContent = projects.length;
  $("#message-nav-count").textContent = getUnreadCount();
}

function renderOverviewProjects() {
  const container = $("#overview-project-list");

  const latestProjects = projects.slice(0, 4);

  if (!latestProjects.length) {
    container.innerHTML = `<p class="no-results">No projects yet. Start building something!</p>`;
    return;
  }

  container.innerHTML = latestProjects
    .map(
      (project) => `
    <div class="project-list-item">
      <div class="project-color color-${escapeHTML(project.color)}">
        ${escapeHTML(getInitial(project.name))}
      </div>

      <div class="project-list-info">
        <strong>${escapeHTML(project.name)}</strong>
        <p>${escapeHTML(project.tech.join(" · ") || "No technologies added")}</p>
      </div>

      <span class="status-pill status-${getStatusClass(project.status)}">
        ${escapeHTML(project.status)}
      </span>
    </div>
  `,
    )
    .join("");
}

function renderActivity() {
  const container = $("#activity-list");

  container.innerHTML = activity
    .slice(0, 4)
    .map(
      (item) => `
    <div class="activity-item">
      <strong>${escapeHTML(item.title)}</strong>
      <p>${escapeHTML(item.description)}</p>
      <time>${escapeHTML(item.date)}</time>
    </div>
  `,
    )
    .join("");
}

function renderOverviewJournal() {
  const container = $("#overview-journal-list");

  const latestEntries = entries.slice(0, 3);

  if (!latestEntries.length) {
    container.innerHTML = `<p class="no-results">No journal entries yet.</p>`;
    return;
  }

  container.innerHTML = latestEntries
    .map(
      (entry) => `
    <article class="mini-entry">
      <strong>${escapeHTML(entry.title)}</strong>
      <p>${escapeHTML(entry.excerpt)}</p>
      <div class="mini-meta">
        <span>${escapeHTML(entry.category)}</span>
        <span>•</span>
        <span>${formatDate(entry.date)}</span>
      </div>
    </article>
  `,
    )
    .join("");
}

function renderOverviewMessages() {
  const container = $("#overview-message-list");

  const latestMessages = messages.slice(0, 2);

  if (!latestMessages.length) {
    container.innerHTML = `<p class="no-results">Your inbox is empty.</p>`;
    return;
  }

  container.innerHTML = latestMessages
    .map(
      (message) => `
    <article class="mini-message">
      <strong>
        ${escapeHTML(message.name)}
        ${message.read ? "" : '<span class="unread-indicator" aria-label="Unread"></span>'}
      </strong>
      <p>${escapeHTML(message.subject)}</p>
      <div class="mini-meta">${formatDate(message.date)}</div>
    </article>
  `,
    )
    .join("");
}

function renderOverview() {
  renderStats();
  renderOverviewProjects();
  renderActivity();
  renderOverviewJournal();
  renderOverviewMessages();
}

// ==========================================
// PROJECTS
// ==========================================

function renderProjects() {
  const container = $("#admin-project-grid");
  const searchTerm = $("#project-search").value.toLowerCase();
  const filter = $("#project-filter").value;

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm) ||
      project.tech.join(" ").toLowerCase().includes(searchTerm);

    const matchesStatus = filter === "all" || project.status === filter;

    return matchesSearch && matchesStatus;
  });

  if (!filteredProjects.length) {
    container.innerHTML = `
      <div class="no-results">
        No projects found. Try another search or add a project.
      </div>
    `;
    return;
  }

  container.innerHTML = filteredProjects
    .map(
      (project) => `
    <article class="admin-project-card">

  <div class="admin-project-thumbnail">
    <iframe
      data-project-thumbnail="${project.id}"
      title="${escapeHTML(project.name)} thumbnail"
      sandbox=""
    ></iframe>

    <div class="admin-project-thumbnail-placeholder">
      <div>
        <div class="thumbnail-placeholder-icon">✳</div>
        <span>No custom thumbnail yet</span>
      </div>
    </div>
  </div>

  <div class="project-color color-${escapeHTML(project.color)}">
    ${escapeHTML(getInitial(project.name))}
  </div>

      <h3>${escapeHTML(project.name)}</h3>
      <p>${escapeHTML(project.description)}</p>

      <div class="project-card-meta">
        <span class="status-pill status-${getStatusClass(project.status)}">
          ${escapeHTML(project.status)}
        </span>
      </div>

      <div class="project-card-tech">
        ${project.tech
          .map(
            (tech) => `
          <span class="tech-tag">${escapeHTML(tech)}</span>
        `,
          )
          .join("")
        }
      </div>

      <div class="project-card-actions">
        <button data-edit-project="${project.id}">Edit project</button>
        <button class="delete-action" data-delete-project="${project.id}">Delete</button>
      </div>
    </article>
  `,
    )
    .join("");
    // Render each project's custom thumbnail in its own sandbox.
container
    .querySelectorAll("[data-project-thumbnail]")
    .forEach((frame) => {
        const projectId = Number(
            frame.dataset.projectThumbnail
        );

        const project = projects.find(
            (item) => item.id === projectId
        );

        if (!project) return;

        const hasThumbnail = Boolean(
            project.thumbnailHtml?.trim() ||
            project.thumbnailCss?.trim()
        );

        if (hasThumbnail) {
            frame.srcdoc = buildThumbnailDocument(
                project.thumbnailHtml,
                project.thumbnailCss
            );

            frame.parentElement.classList.add("has-thumbnail");
        } else {
            frame.hidden = true;
        }
    });
}

$("#project-search").addEventListener("input", renderProjects);
$("#project-filter").addEventListener("change", renderProjects);

// ==========================================
// PROJECT MODAL
// ==========================================

const projectModal = $("#project-modal");
const projectForm = $("#project-form");

// ==========================================
// PROJECT THUMBNAIL EDITOR
// ==========================================

const thumbnailHtmlInput = $("#project-thumbnail-html");
const thumbnailCssInput = $("#project-thumbnail-css");
const thumbnailPreview = $("#project-thumbnail-preview");
const thumbnailPreviewStatus = $("#thumbnail-preview-status");
const clearThumbnailButton = $("#clear-project-thumbnail");

function buildThumbnailDocument(html = "", css = "") {
  // Prevent a CSS string from closing the style element.
  const safeCss = String(css).replace(/<\/style/gi, "<\\/style");

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta
        http-equiv="Content-Security-Policy"
        content="
            default-src 'none';
            img-src https: data: blob:;
            style-src 'unsafe-inline';
            font-src https: data:;
            object-src 'none';
            base-uri 'none';
            form-action 'none';
            frame-src 'none';
        "
    >
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <style>
        * {
            box-sizing: border-box;
        }

        html,
        body {
            width: 100%;
            min-height: 100%;
            margin: 0;
        }

        body {
            overflow: hidden;
        }

        ${safeCss}
    </style>
</head>
<body>
    ${String(html)}
</body>
</html>`;
}

function updateProjectThumbnailPreview() {
  const html = thumbnailHtmlInput.value;
  const css = thumbnailCssInput.value;

  thumbnailPreview.srcdoc = buildThumbnailDocument(html, css);

  const hasCode = html.trim() || css.trim();

  thumbnailPreviewStatus.textContent = hasCode
    ? "Preview updated"
    : "No thumbnail code yet";
}

thumbnailHtmlInput.addEventListener("input", updateProjectThumbnailPreview);

thumbnailCssInput.addEventListener("input", updateProjectThumbnailPreview);

clearThumbnailButton.addEventListener("click", () => {
  const confirmed = confirm("Clear both the thumbnail HTML and CSS?");

  if (!confirmed) return;

  thumbnailHtmlInput.value = "";
  thumbnailCssInput.value = "";

  updateProjectThumbnailPreview();
});

function openProjectModal(project = null) {
  editingProjectId = project ? project.id : null;
  projectForm.reset();

  $("#project-modal-title").innerHTML = project
    ? "Edit project<span>.</span>"
    : "New project<span>.</span>";

  if (project) {
    projectForm.elements.name.value = project.name;
    projectForm.elements.description.value = project.description;
    projectForm.elements.status.value = project.status;
    projectForm.elements.color.value = project.color;
    projectForm.elements.tech.value = project.tech.join(", ");
    projectForm.elements.url.value = project.url || "";

    thumbnailHtmlInput.value = project.thumbnailHtml || "";
    thumbnailCssInput.value = project.thumbnailCss || "";
  }

  updateProjectThumbnailPreview();

  projectModal.hidden = false;
  document.body.style.overflow = "hidden";
  $("#project-name").focus();
}

function closeModal(modal) {
  modal.hidden = true;
  document.body.style.overflow = "";
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach(closeModal);
}

document.querySelectorAll('[data-action="new-project"]').forEach((button) => {
  button.addEventListener("click", () => openProjectModal());
});

projectForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(projectForm);
  const url = String(formData.get("url") || "").trim();

  if (url && !/^https:\/\//i.test(url)) {
    alert("Please use a secure https:// project link.");
    return;
  }

  const projectData = {
    name: String(formData.get("name")).trim(),
    description: String(formData.get("description")).trim(),
    status: String(formData.get("status")),
    color: String(formData.get("color")),

    tech: String(formData.get("tech"))
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),

    url,

    thumbnailHtml: String(formData.get("thumbnailHtml") || ""),

    thumbnailCss: String(formData.get("thumbnailCss") || ""),
  };

  if (editingProjectId !== null) {
    projects = projects.map((project) =>
      project.id === editingProjectId
        ? { ...project, ...projectData }
        : project,
    );

    addActivity("Project updated", `${projectData.name} was updated.`);
  } else {
    projects.unshift({
      id: Date.now(),
      ...projectData,
    });

    addActivity(
      "New project added",
      `${projectData.name} was added to your portfolio.`,
    );
  }

  closeModal(projectModal);
  renderAll();
  showView("projects");
});

// ==========================================
// JOURNAL
// ==========================================

function renderJournal() {
  const container = $("#admin-entry-list");

  const publishedCount = entries.filter(
    (entry) => entry.status === "Published",
  ).length;
  const draftCount = entries.filter((entry) => entry.status === "Draft").length;

  $("#journal-total").textContent = entries.length;
  $("#journal-published").textContent = publishedCount;
  $("#journal-drafts").textContent = draftCount;

  if (!entries.length) {
    container.innerHTML = `<div class="no-results">No journal entries yet. Write your first one!</div>`;
    return;
  }

  container.innerHTML = entries
    .map((entry) => {
      const date = shortDate(entry.date);

      return `
      <article class="admin-entry">
        <div class="entry-date-box">
          <strong>${date.day}</strong>
          <span>${escapeHTML(date.month)}</span>
        </div>

        <div class="entry-info">
          <h3>${escapeHTML(entry.title)}</h3>
          <p>${escapeHTML(entry.excerpt)}</p>
          <div class="mini-meta">
            <span>${escapeHTML(entry.category)}</span>
            <span>•</span>
            <span>${escapeHTML(entry.status)}</span>
          </div>
        </div>
        ${
          entry.images?.length
            ? `
  <div class="journal-entry-thumbnails">
    ${entry.images
      .map(
        (image) => `
      <img src="${image.url}" alt="${escapeHTML(image.name)}">
    `,
      )
      .join("")}
  </div>
`
            : ""
        }

        <div class="entry-actions">
          <button data-toggle-entry="${entry.id}">
            ${entry.status === "Published" ? "Unpublish" : "Publish"}
          </button>
          <button class="delete-action" data-delete-entry="${entry.id}">Delete</button>
        </div>
      </article>
    `;
    })
    .join("");
}

const journalModal = $("#journal-modal");
const journalForm = $("#journal-form");

let selectedJournalImages = [];

const imageInput = $("#entry-images");
const imagePreview = $("#journal-image-preview");

function renderJournalImagePreview() {
  imagePreview.innerHTML = `
    ${selectedJournalImages
      .map(
        (image, index) => `
      <div class="journal-image-item">
        <img src="${image.url}" alt="${escapeHTML(image.name)}">

        <button
          type="button"
          data-remove-journal-image="${index}"
          aria-label="Remove ${escapeHTML(image.name)}"
        >×</button>
      </div>
    `,
      )
      .join("")}
  `;

  const count = selectedJournalImages.length;

  if (count) {
    imagePreview.insertAdjacentHTML(
      "beforeend",
      `<p class="journal-image-count">${count} image${count === 1 ? "" : "s"} selected</p>`,
    );
  }
}

function clearJournalImages() {
  selectedJournalImages.forEach((image) => {
    URL.revokeObjectURL(image.url);
  });

  selectedJournalImages = [];
  imageInput.value = "";
  renderJournalImagePreview();
}

imageInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files);

  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      alert(`${file.name} is not a supported image.`);
      continue;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(`${file.name} is larger than 5 MB.`);
      continue;
    }

    if (selectedJournalImages.length >= 5) {
      alert("You can add up to 5 images per journal entry.");
      break;
    }

    const alreadyAdded = selectedJournalImages.some(
      (image) => image.name === file.name && image.size === file.size,
    );

    if (alreadyAdded) continue;

    selectedJournalImages.push({
      name: file.name,
      size: file.size,
      file,
      url: URL.createObjectURL(file),
    });
  }

  imageInput.value = "";
  renderJournalImagePreview();
});

imagePreview.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-journal-image]");

  if (!removeButton) return;

  const index = Number(removeButton.dataset.removeJournalImage);
  const [removedImage] = selectedJournalImages.splice(index, 1);

  if (removedImage) {
    URL.revokeObjectURL(removedImage.url);
  }

  renderJournalImagePreview();
});

document
  .querySelector('[data-action="new-entry"]')
  .addEventListener("click", () => {
    journalForm.reset();
    clearJournalImages();

    journalModal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#entry-title").focus();
  });

journalForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(journalForm);

  const newEntry = {
    id: Date.now(),
    title: String(formData.get("title")).trim(),
    category: String(formData.get("category")),
    excerpt: String(formData.get("excerpt")).trim(),
    status: String(formData.get("status")),
    date: new Date().toISOString().slice(0, 10),
    images: selectedJournalImages.map((image) => ({
      name: image.name,
      url: image.url,
    })),
  };

  entries.unshift(newEntry);

  addActivity(
    "Journal entry created",
    `${newEntry.title} was saved as ${newEntry.status.toLowerCase()}.`,
  );

  closeModal(journalModal);
  renderAll();
  showView("journal");
});

// ==========================================
// MESSAGES
// ==========================================

function renderMessages() {
  const container = $("#inbox-list");

  if (!messages.length) {
    container.innerHTML = `<div class="empty-state"><p>Your inbox is empty.</p></div>`;
    $("#message-detail").innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✉</div>
        <h2>No messages yet.</h2>
        <p>New contact form submissions will appear here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = messages
    .map(
      (message) => `
    <button
      class="inbox-message ${selectedMessageId === message.id ? "selected" : ""}"
      data-select-message="${message.id}"
      aria-pressed="${selectedMessageId === message.id}"
    >
      <strong>
        ${escapeHTML(message.name)}
        ${message.read ? "" : '<span class="unread-indicator" aria-label="Unread"></span>'}
      </strong>
      <p>${escapeHTML(message.subject)}</p>
      <time>${formatDate(message.date)}</time>
    </button>
  `,
    )
    .join("");

  if (selectedMessageId !== null) {
    renderMessageDetail(selectedMessageId);
  }
}

function renderMessageDetail(messageId) {
  const message = messages.find((item) => item.id === messageId);
  const container = $("#message-detail");

  if (!message) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">✉</div>
        <h2>Your inbox, your space.</h2>
        <p>Select a message to read it here.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <p class="eyebrow">MESSAGE DETAILS</p>
    <h2>${escapeHTML(message.subject)}</h2>

    <p class="message-sender">
      From <strong>${escapeHTML(message.name)}</strong>
      · ${escapeHTML(message.email)}
      · ${formatDate(message.date)}
    </p>

    <div class="message-body">${escapeHTML(message.body)}</div>

    <div class="message-detail-actions">
      <a class="primary-button" href="mailto:${encodeURIComponent(message.email)}?subject=${encodeURIComponent(`Re: ${message.subject}`)}">
        Reply by email ↗
      </a>

      <button class="secondary-button" data-toggle-read="${message.id}">
        Mark as ${message.read ? "unread" : "read"}
      </button>

      <button class="secondary-button" data-delete-message="${message.id}">
        Delete message
      </button>
    </div>
  `;
}

// ==========================================
// SHARED CLICK ACTIONS
// ==========================================

document.addEventListener("click", (event) => {
  const editProjectButton = event.target.closest("[data-edit-project]");
  const deleteProjectButton = event.target.closest("[data-delete-project]");
  const deleteEntryButton = event.target.closest("[data-delete-entry]");
  const toggleEntryButton = event.target.closest("[data-toggle-entry]");
  const selectMessageButton = event.target.closest("[data-select-message]");
  const toggleReadButton = event.target.closest("[data-toggle-read]");
  const deleteMessageButton = event.target.closest("[data-delete-message]");
  const closeButton = event.target.closest("[data-close-modal]");

  if (editProjectButton) {
    const id = Number(editProjectButton.dataset.editProject);
    const project = projects.find((item) => item.id === id);
    if (project) openProjectModal(project);
  }

  if (deleteProjectButton) {
    const id = Number(deleteProjectButton.dataset.deleteProject);
    const project = projects.find((item) => item.id === id);

    if (project && confirm(`Delete "${project.name}" from this dashboard?`)) {
      projects = projects.filter((item) => item.id !== id);
      addActivity("Project deleted", `${project.name} was removed.`);
      renderAll();
      renderProjects();
    }
  }

  if (deleteEntryButton) {
    const id = Number(deleteEntryButton.dataset.deleteEntry);
    const entry = entries.find((item) => item.id === id);

    if (entry && confirm(`Delete "${entry.title}"?`)) {
      entries = entries.filter((item) => item.id !== id);
      addActivity("Journal entry deleted", `${entry.title} was removed.`);
      renderAll();
    }
  }

  if (toggleEntryButton) {
    const id = Number(toggleEntryButton.dataset.toggleEntry);

    entries = entries.map((entry) => {
      if (entry.id !== id) return entry;

      const nextStatus = entry.status === "Published" ? "Draft" : "Published";

      addActivity(
        nextStatus === "Published"
          ? "Journal entry published"
          : "Journal entry unpublished",
        entry.title,
      );

      return { ...entry, status: nextStatus };
    });

    renderAll();
  }

  if (selectMessageButton) {
    selectedMessageId = Number(selectMessageButton.dataset.selectMessage);

    const message = messages.find((item) => item.id === selectedMessageId);

    if (message) {
      message.read = true;
    }

    renderMessages();
    renderStats();
    renderOverviewMessages();
  }

  if (toggleReadButton) {
    const id = Number(toggleReadButton.dataset.toggleRead);

    messages = messages.map((message) =>
      message.id === id ? { ...message, read: !message.read } : message,
    );

    renderAll();
    renderMessages();
  }

  if (deleteMessageButton) {
    const id = Number(deleteMessageButton.dataset.deleteMessage);
    const message = messages.find((item) => item.id === id);

    if (message && confirm(`Delete the message from ${message.name}?`)) {
      messages = messages.filter((item) => item.id !== id);
      selectedMessageId = null;
      addActivity(
        "Message deleted",
        `A message from ${message.name} was removed.`,
      );
      renderAll();
      renderMessages();
    }
  }

  if (closeButton) {
    closeAllModals();
  }
});

// ==========================================
// MODAL CONTROLS
// ==========================================

document.querySelectorAll(".modal-backdrop").forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal(modal);
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeAllModals();
    closeSidebar();
  }
});

// ==========================================
// DATE + INITIALIZATION
// ==========================================

function renderDate() {
  $("#today-date").textContent = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function renderAll() {
  renderOverview();
  renderProjects();
  renderJournal();
  renderMessages();
}

renderDate();
renderAll();
