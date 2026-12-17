const { users, files } = libraryContent;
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
    fragment.querySelector(".file-name").textContent = [filename, owner].filter(Boolean).join(" · ");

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
        searchableText: `${title} ${filename} ${owner}`.toLowerCase(),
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
