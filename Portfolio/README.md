# Cyber Security Analyst — Portfolio

This is a simple static portfolio site tailored for a Cyber Security Analyst. It includes a profile card with an image gallery you can upload images to from your device, and a feature to choose one image as your profile picture. The selection and uploaded images persist locally using browser localStorage.

Files

- `index.html` — main page
- `styles.css` — styles
- `script.js` — image upload/gallery and persistence logic

How to use

1. Open `index.html` in your browser (double-click or use the browser "Open File").

Optional: start a quick local server (recommended for some browsers to avoid certain file:// restrictions):

PowerShell (if you have Python installed):

```powershell
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Usage

- Click "Upload profile images (gallery)" and choose one or more images from your device.
- Thumbnails appear in the gallery.
- Click "Set Profile" on any thumbnail to make it your main profile image — this selection is saved.
- Images and the selected profile persist across page reloads (in the browser where you uploaded them).

Notes & next steps

- This site is static and stores images in localStorage (base64). For large galleries or public hosting, consider uploading to a server or cloud storage and storing only references/URLs.
- To publish publicly, host on GitHub Pages or any static host and replace the placeholder contact links.
- If you'd like, I can add a contact form (with serverless submit), a downloadable resume link, or a polished theme.
