# HEHE lab

A static documentation template for GitHub Pages using HTML, CSS and
JavaScript. To preview it locally, run `python3 -m http.server 8000`
from the repository root and open http://localhost:8000.

## Add a file

1. Put the file in `project/`, for example `project/Setup/Docker.txt`.
2. Add an item to `files` in `js/content.js`:

   { path: "project/Setup/Docker.txt", title: "Docker Setup" }

Use a repository-relative path without a leading slash. The title is optional
and defaults to the filename. The list follows the order in the array. The
site previews text files inline. For other types, View opens the original file.

## Add a user

1. Add an item to `users` in `js/content.js`:

   { id: "alex", name: "Alex" }

2. Add the user's ID to any file they own:

   { path: "project/Setup/Docker.txt", title: "Docker Setup", user: "alex" }

IDs must be unique. Files without a user remain visible under All contributors.
The contributor filter appears automatically when two or more users are configured.

## Reuse this template

Edit the arrays in `js/content.js`. An empty `files` array displays an empty
library. Edit the site title and heading in `index.html`, and the palette in
`css/style.css`.

Publish from the branch root in GitHub Pages settings. The site uses relative
paths so it also works under a repository subdirectory.
