const { profile, projects = [], users, files } = libraryContent;
const userNames = new Map(users.map((user) => [user.id, user.name]));
const filesByLink = new Map();
const filters = document.querySelector("#filters");
const userFilter = document.querySelector("#user-filter");
const search = document.querySelector("#search");
const list = document.querySelector("#file-list");
const count = document.querySelector("#file-count");
const empty = document.querySelector("#empty");
const template = document.querySelector("#file-template");

const reader = document.querySelector("#reader");
const readerTitle = document.querySelector("#reader-title");
const readerFilename = document.querySelector("#reader-filename");
const readerDownload = document.querySelector("#reader-download");
const readerStatus = document.querySelector("#reader-status");
const readerContent = document.querySelector("#reader-content");
const textExtensions = new Set(["txt", "md", "log", "csv", "json", "yaml", "yml", "ini", "sh", "py", "c", "cpp", "h", "hpp"]);
let previewRequest;

if (profile?.name) {
    document.querySelector("#profile-name").textContent = `Hi, I’m ${profile.name}.`;
    document.title = `${profile.name} | HEHE lab`;
}
if (profile?.intro) {
    const profileIntro = document.querySelector("#profile-intro");
    profileIntro.textContent = profile.intro;
    profileIntro.hidden = false;
}
if (profile?.focus) {
    const focus = document.querySelector("#profile-focus");
    focus.textContent = profile.focus;
    focus.hidden = false;
}
if (profile?.visual?.path) {
    const figure = document.querySelector("#profile-visual");
    const image = document.querySelector("#profile-image");
    const caption = document.querySelector("#profile-caption");
    caption.textContent = profile.visual.caption || "";
    caption.hidden = !profile.visual.caption;
    image.addEventListener("error", () => { figure.hidden = true; }, { once: true });
    image.src = profile.visual.path;
    image.alt = profile.visual.alt || "";
    figure.hidden = false;
}
if (profile?.github) {
    const github = document.querySelector("#profile-github");
    github.href = profile.github;
    github.hidden = false;
    const repositories = document.querySelector("#github-repositories");
    const repositoriesUrl = new URL(profile.github);
    repositoriesUrl.searchParams.set("tab", "repositories");
    repositories.href = repositoriesUrl;
    repositories.hidden = false;
}

const projectList = document.querySelector("#project-list");
const projectTemplate = document.querySelector("#project-template");
for (const project of projects) {
    const card = projectTemplate.content.cloneNode(true);
    card.firstElementChild.classList.toggle("is-featured", Boolean(project.featured));
    card.querySelector("h3").textContent = project.title;
    const tools = card.querySelector(".project-tools");
    tools.textContent = project.tools || "";
    tools.hidden = !project.tools;
    const summary = card.querySelector(".project-summary");
    summary.textContent = project.summary || "";
    summary.hidden = !project.summary;
    const link = card.querySelector(".project-link");
    link.href = project.url;
    link.setAttribute("aria-label", `View repository for ${project.title}`);
    projectList.append(card);
}
document.querySelector("#projects").hidden = projects.length === 0;
document.querySelector("#projects-nav").hidden = projects.length === 0;
document.querySelector("#hero-projects").hidden = projects.length === 0;

const navigation = document.querySelectorAll(".nav-link");
function markCurrentSection() {
    const current = [...navigation].find((link) => !link.hidden && link.hash === location.hash) || navigation[0];
    for (const link of navigation) {
        if (link === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
    }
}
window.addEventListener("hashchange", markCurrentSection);
markCurrentSection();

for (const user of users) {
    userFilter.add(new Option(user.name, user.id));
}
userFilter.hidden = users.length < 2;

for (const file of files) {
    const filename = file.path.split("/").pop();
    const title = file.title || filename;
    const owner = userNames.get(file.user) || "";
    const fragment = template.content.cloneNode(true);
    const view = fragment.querySelector("[data-view]");
    const download = fragment.querySelector("[download]");

    fragment.querySelector("h3").textContent = title;
    const summary = fragment.querySelector(".file-summary");
    summary.textContent = file.summary || "";
    summary.hidden = !file.summary;
    const rowOwner = users.length > 1 ? owner : "";
    fragment.querySelector(".file-name").textContent = [filename, rowOwner].filter(Boolean).join(" · ");

    // Encode each segment so spaces, Unicode and filename punctuation work.
    const url = file.path.split("/").map(encodeURIComponent).join("/");
    view.href = url;
    view.setAttribute("aria-label", `View ${title}`);
    download.href = url;
    download.download = filename;
    download.setAttribute("aria-label", `Download ${title}`);

    const extension = filename.split(".").pop().toLowerCase();
    filesByLink.set(view, {
        row: fragment.firstElementChild,
        filename,
        title,
        user: file.user,
        searchableText: `${title} ${filename} ${owner} ${file.summary || ""}`.toLowerCase(),
        canPreview: textExtensions.has(extension)
    });
    list.append(fragment);
}

function filterFiles() {
    const query = search.value.trim().toLowerCase();
    const user = userFilter.value;
    let matches = 0;

    for (const file of filesByLink.values()) {
        const matchesUser = !user || file.user === user;
        const visible = matchesUser && file.searchableText.includes(query);
        file.row.hidden = !visible;
        if (visible) matches += 1;
    }

    count.textContent = `${matches} ${matches === 1 ? "file" : "files"}`;
    list.hidden = matches === 0;
    empty.hidden = matches > 0;
    empty.textContent = files.length ? "No files match your filters." : "No files have been added yet.";
}

async function openPreview(link, file) {
    previewRequest = new AbortController();
    const request = previewRequest;

    readerTitle.textContent = file.title;
    readerFilename.textContent = file.filename;
    readerDownload.href = link.href;
    readerDownload.download = file.filename;
    readerStatus.textContent = "Loading preview…";
    readerStatus.hidden = false;
    readerContent.hidden = true;
    readerContent.textContent = "";
    reader.showModal();

    try {
        const response = await fetch(link.href, { signal: request.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const content = await response.text();
        if (request.signal.aborted) return;

        readerContent.textContent = content;
        readerContent.hidden = false;
        readerContent.scrollTop = 0;
        readerContent.scrollLeft = 0;
        readerStatus.hidden = true;
    } catch {
        if (request.signal.aborted) return;
        readerStatus.textContent = "Could not load the preview. You can still open or download the original file.";
        const original = document.createElement("a");
        original.href = link.href;
        original.textContent = "Open original file";
        readerStatus.append(" ", original);
    }
}

list.addEventListener("click", (event) => {
    const link = event.target.closest("[data-view]");
    const file = filesByLink.get(link);
    if (!file?.canPreview || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        location.protocol === "file:" || typeof reader.showModal !== "function") return;

    event.preventDefault();
    openPreview(link, file);
});

reader.addEventListener("close", () => {
    previewRequest?.abort();
});
search.addEventListener("input", filterFiles);
userFilter.addEventListener("change", filterFiles);
filters.hidden = files.length === 0;
filterFiles();
