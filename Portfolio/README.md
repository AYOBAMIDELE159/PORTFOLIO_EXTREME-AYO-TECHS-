# Cyber Security Analyst — Portfolio

This is a professional portfolio website tailored for a Cyber Security Analyst, featuring profile customization, image gallery, and drag-and-drop uploads. **This version includes security protections** to keep your code private and prevent unauthorized access.

## 🔒 Security Features

✅ Obfuscated & minified code (nearly impossible to read)
✅ Developer tools completely disabled (F12, Ctrl+Shift+I, right-click blocked)
✅ Security headers to prevent clickjacking and XSS
✅ Text selection disabled for extra protection
✅ Continuous DevTools detection every 500ms

See `SECURITY.md` for detailed security implementation.

## 📁 Files

- `index.html` — Main page
- `styles.min.css` — Minified & protected CSS (USED)
- `script.min.js` — Obfuscated & minified JavaScript (USED)
- `.htaccess` — Apache security headers
- `netlify.toml` — Netlify security configuration
- `SECURITY.md` — Detailed security documentation
- `styles.css` — Original CSS (backup/reference)
- `script.js` — Original JavaScript (backup/reference)

## 🚀 How to Use

1. Click **"Edit Profile"** to customize your name, role, email, and LinkedIn.
2. Upload images via **file input or drag & drop**.
3. Click **"Set Profile"** on any image to make it your main profile picture.
4. All changes persist across page refreshes.

## 🌐 Deployment

**Netlify (Recommended):**
```
1. Go to https://app.netlify.com
2. Drag & drop this folder
3. Your site goes live with security headers applied
4. URL: https://your-site.netlify.app
```

**GitHub Pages:**
```
1. Push to GitHub
2. Enable Pages in settings
3. URL: https://username.github.io/portfolio
```

## 📱 Features

- Profile picture gallery with upload
- Editable profile info (persisted)
- Drag-and-drop image uploads
- Fully responsive mobile design
- All data persists locally (localStorage)

## ⚠️ Security Note

This version uses client-side obfuscation and DevTools blocking. While strong, determined developers can still reverse-engineer code. For highly sensitive applications, use server-side authentication and backend logic.

---

© AYO TECHS — Cyber Security Analyst Portfolio
