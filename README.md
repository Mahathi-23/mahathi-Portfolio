# Mahathi Jayakumar — Personal Developer Portfolio

A modern, responsive personal developer portfolio built with **HTML5, CSS3, Vanilla JavaScript, and Bootstrap 5**.

Designed with a **Digital Dreamscape + Cherry Chrome + Neo-Brutalist Creative** visual identity using **Playfair Display**, **Space Grotesk**, and **Inter**.

---

## Features

- **Responsive Navigation** with active section tracking, smooth scrolling, and mobile drawer menu
- **Full-Screen Editorial Hero** with seamless portrait cutout, curved gradient ribbons, and quick CTAs
- **Contrasting About Me Section** with education card (`B.Tech Information Technology`, Karpagam College of Engineering, `2025–2029`)
- **Skills Overview** across Programming, Web Development, AI & Emerging Tech, and Core Skills
- **Asymmetric Project Gallery** with category filters (`All`, `Web`, `Python`, `Hardware`) featuring Skillora, CredLink, Smart Timetable Generator, Smart Quiz Buzzer, Food Ordering Website, and Agri Monitor
- **Experience Timeline** highlighting the WAY2ME Web Developer Internship (`May 2026 – June 2026`)
- **Achievements & NPTEL Certifications** with interactive certificate preview modal
- **Where I Code** 9-platform grid (GitHub, LinkedIn, LeetCode, Codolio, CodeChef, Codeforces, Code360, HackerRank, TakeUForward)
- **Validated Contact Form** with one-click email copy and configurable direct email delivery

---

## Project Structure

```text
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── profile-hero.png
│       ├── profile.jpg
│       ├── projects/
│       └── certificates/
├── resume/
│   └── Mahathi_Jayakumar_Resume.pdf
├── .gitignore
├── .nojekyll
└── README.md
```

---

## How to Upload & Host on GitHub Pages

### Option 1: Upload directly via GitHub website
1. Create a new public repository on GitHub (for example: `mahathi-portfolio` or `Mahathi-23.github.io`).
2. Extract `Mahathi_Jayakumar_Portfolio.zip`.
3. Click **Add file → Upload files** in your repository.
4. Drag and drop **all extracted files and folders** (make sure `index.html` is at the root of the repo).
5. Click **Commit changes**.
6. Go to **Settings → Pages → Build and deployment**.
7. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, then click **Save**.
8. Your live portfolio will be published at `https://<your-username>.github.io/<repo-name>/` (or `https://mahathi-23.github.io/` if named `Mahathi-23.github.io`).

### Option 2: Push using Git
```bash
git init
git add .
git commit -m "Initial portfolio upload"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

---

## Customization Notes

- Replace `resume/Mahathi_Jayakumar_Resume.pdf` with your final resume PDF.
- Official NPTEL PDF certificates are included in `assets/images/certificates/` (`nptel-iot.pdf` and `nptel-soft-skills.pdf`) with matching SVG cover thumbnails.
- Update project **GitHub** / **View Project** links (`href="#"`) and the **CredLink** description in `index.html`.
- To enable direct contact form delivery without opening a mail app, add your Formspree or FormSubmit endpoint inside `CONTACT_FORM_CONFIG.endpoint` in `js/script.js`.

---

© 2026 Mahathi Jayakumar. All Rights Reserved.
