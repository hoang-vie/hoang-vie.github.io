# HEHE lab

A static personal site template for GitHub Pages using HTML, CSS and
JavaScript. To preview it locally, run `python3 -m http.server 8000`
from the repository root and open http://localhost:8000.

## Edit the profile and projects

`js/content.js` holds the whole page's editable content. Set `profile.name`,
`profile.intro` and `profile.github` for your introduction. You can add a
short `profile.focus` and an optional `profile.visual` with a relative image
path, alt text and caption. Add each public
project to `projects` with a `title` and `url`. You can also add `tools` and
`summary`. Set `featured: true` on the first project to emphasize it. An
empty `projects` array hides the projects section and its links.

## Add a file

1. Put the file in `project/`, for example `project/Setup/Docker.txt`.
2. Add an item to `files` in `js/content.js`:

   { path: "project/Setup/Docker.txt", title: "Docker Setup" }

Use a repository-relative path without a leading slash. The title is optional
and defaults to the filename. Set `summary` to add a short description.
The list follows the order in the array. The site previews text files inline.
For other types, View opens the original file.

## Add a user

1. Add an item to `users` in `js/content.js`:

   { id: "alex", name: "Alex" }

2. Add the user's ID to any file they own:

   { path: "project/Setup/Docker.txt", title: "Docker Setup", user: "alex" }

IDs must be unique. Files without a user remain visible under All contributors.
The contributor filter appears automatically when two or more users are configured.

## Reuse this template

An empty `files` array displays an empty library. Edit the site's HEHE lab
branding in `index.html` and `js/library.js`, and the palette in `css/style.css`.

Publish from the branch root in GitHub Pages settings. The site uses relative
paths so it also works under a repository subdirectory.
