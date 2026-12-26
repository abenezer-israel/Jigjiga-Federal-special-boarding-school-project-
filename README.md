# Jigjiga Federal Special Boarding School – Website

Open `index.html` in a browser, or upload the whole folder to any web host.

```
index.html      page structure
css/style.css   all colors and responsive layout (colors are variables at the top of the file)
js/main.js      menu, search, dark mode, forms, news, gallery, staff portal
images/         photos and logos
```

## Things to know
- Colors: edit `--navy`, `--green`, `--gold` at the top of `css/style.css`.
- News: the 4 default stories are in the `STATIC` list in `js/main.js`.
- **Staff news posting (teachers / principals)** was built for the Claude demo page and
  only works there. On your own host the portal shows the sign-in message and the default
  news. To make it real, connect `main.js` to a backend (Firebase, Supabase, or your own
  server) with two roles: teacher (posts wait for approval) and principal (approves, deletes).
- The Apply Now form is a demo and does not send data anywhere yet.
- Replace the photos in `images/` with the original high-resolution ones for a sharper site.
