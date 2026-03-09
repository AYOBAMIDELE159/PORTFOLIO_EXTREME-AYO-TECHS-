# Cyber Security Analyst Portfolio — PROTECTED VERSION

This is a privacy-protected version of your portfolio website with code obfuscation and developer tools disabled.

## Security Features

✅ **Code Obfuscation & Minification**
- JavaScript minified and obfuscated (`script.min.js`)
- CSS minified (`styles.min.css`)
- Makes source code extremely difficult to read or extract

✅ **Developer Tools Disabled**
- F12, Ctrl+Shift+I, right-click inspect blocked
- Console access prevented
- DevTools detection every 500ms ensures continuous protection
- Unauthorized access attempts trigger access denied message

✅ **Security Headers**
- X-Frame-Options: Prevents clickjacking
- X-Content-Type-Options: Prevents MIME sniffing
- X-XSS-Protection: Browser XSS filter enabled
- Cache-Control: Prevents caching of sensitive content
- Content-Security-Policy: Restricts resource loading

✅ **Additional Protections**
- Text selection disabled (user-select: none)
- .htaccess file protects sensitive files (Apache servers)
- netlify.toml provides security headers for Netlify hosting

## Files

- `index.html` — Main portfolio page
- `styles.min.css` — Minified & protected CSS
- `script.min.js` — Obfuscated & minified JavaScript
- `styles.css` — Original CSS (kept for reference, not used)
- `script.js` — Original JavaScript (kept for reference, not used)
- `.htaccess` — Apache security headers
- `netlify.toml` — Netlify security configuration

## Deployment

### For Netlify (Recommended)
1. Drag & drop this folder to https://app.netlify.com
2. Security headers automatically applied via `netlify.toml`
3. Your site is live with full protection

### For GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in settings
3. Note: GitHub Pages doesn't use .htaccess, but obfuscation provides protection

### For Apache Hosting
1. Upload all files including `.htaccess`
2. Security headers applied automatically
3. Sensitive files protected by .htaccess rules

## Features

- **Profile Picture Gallery** — Upload and set your profile picture (persisted)
- **Editable Profile Info** — Name, role, email, LinkedIn (all persisted)
- **Drag & Drop Upload** — Easy image uploads with visual feedback
- **Responsive Design** — Works perfectly on mobile and desktop
- **Mobile Friendly** — Full functionality on all devices
- **Data Persistence** — All changes saved locally (localStorage)

## How to Use

1. Click "Edit Profile" to customize your name, role, email, and LinkedIn
2. Upload profile pictures via file input or drag & drop
3. Click "Set Profile" on any image to make it your main profile picture
4. All changes persist across page refreshes and reopens

## Important Notes

⚠️ **Limitations of Client-Side Protection:**
- While this version provides strong obfuscation, no client-side protection is 100% foolproof
- Determined developers can still reverse-engineer minified code with advanced tools
- For highly sensitive applications, consider server-side logic and authentication

⚠️ **localStorage Data:**
- Profile pictures are stored as base64 in localStorage
- For large galleries or production apps, use server/cloud storage instead
- localStorage is limited (~5-10MB per domain)

## Support

For issues or improvements, contact: davidalonge02@gmail.com

© AYO TECHS — Cyber Security Analyst Portfolio
