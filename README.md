# CV Maker — Professional Resume & Cover Letter Builder (V2.0)

**CV Maker** is a high-performance, fully client-side, responsive CV and resume builder tailored specifically for Bangladeshi students, graduates, and professionals.

Built strictly with modern **HTML5, CSS3, and Vanilla JavaScript (ES6+)**, CV Maker requires no node build steps, no backend servers, and zero paid APIs. All data is kept 100% confidential and processed directly in the user's browser.

---

## 🌟 Comprehensive Features (V2.0)

### 1. Branding & Visual Identity
- Clean, stylish **"CV"** monogram logo with modern teal/sky-blue accents.
- PWA icons in 192×192 and 512×512 resolutions with maskable support.
- Native **Dark Mode** toggle with full theme switching and preference saving.

### 2. 5 Distinct Resume Templates
- **Classic Teal (Default)**: Two-column layout with wide teal objective banner, bold uppercase headings with thin divider lines, and upper-right photo frame. Faithfully recreates the professional reference design.
- **Modern Professional**: Dark navy header band, electric sky-blue accents, circular photo, and two-column layout.
- **Simple ATS**: Clean, single-column layout strictly formatted for Applicant Tracking System readability.
- **Minimalist**: Elegant serif typography (Merriweather), restrained whitespace, subtle divider rules, and clean inline skill tags.
- **Creative**: Split-screen design with bold navy sidebar, vibrant coral (`#f97316`) accents, and modern visual contrast.

### 3. Bangladesh Education System (15 Top Universities)
- **Secondary School (SSC / O-Level)**: All 12 national boards (Dhaka, Chattogram, Cumilla, Rajshahi, Jashore, Barishal, Sylhet, Dinajpur, Mymensingh, Madrasah, Technical, Other) and groups (Science, Business Studies, Humanities, Other).
- **Higher Secondary / College (HSC / A-Level)**: Complete board, group, GPA, and achievement tracking.
- **Diploma in Engineering**: BTEB board integration, technology major, passing year, and CGPA.
- **15 Verified Universities Database (`data/universities.js`)**:
  1. Daffodil International University (DIU)
  2. North South University (NSU) *(Strictly verified: no Software Engineering)*
  3. BRAC University (BRACU)
  4. Independent University, Bangladesh (IUB)
  5. East West University (EWU)
  6. American International University-Bangladesh (AIUB)
  7. University of Dhaka (DU)
  8. Bangladesh University of Engineering and Technology (BUET)
  9. Chittagong University of Engineering and Technology (CUET)
  10. Jahangirnagar University (JU)
  11. University of Rajshahi (RU)
  12. Khulna University of Engineering & Technology (KUET)
  13. Shahjalal University of Science and Technology (SUST)
  14. United International University (UIU)
  15. Ahsanullah University of Science and Technology (AUST)
  - Full support for Custom / Unlisted Universities, Departments, and Degrees.
  - Cascading resets: Changing university resets department and degree. Changing department resets degree.

### 4. Advanced Resume Sections
- **Personal Information**: Full name, title, profile photo with client-side canvas compression, contact details, optional DOB/gender/nationality, social profiles (LinkedIn, GitHub, Website), and career objective.
- **Work Experience**: Company, job title, employment type, location, date range, currently-working toggle, and bulleted achievements.
- **Projects**: Title, tech stack, duration, repository/live URL, and key engineering challenges.
- **Skills**: Interactive tag pills with instant removal and Enter-key shortcut.
- **Languages**: Dynamic list with 5 proficiency levels.
- **Honors & Awards, Certifications, Activities & Volunteering, Interests**.
- **References**: Academic supervisors, former managers, organizations, and contact info.
- **Automatic Section Hiding**: Unused sections are cleanly omitted from the live preview and exported PDF.

### 5. Bonus Productivity Tools
- **Multiple CV Profiles**: Save multiple distinct resumes (e.g. "Software Engineer", "Academic CV", "Company A") and switch between them instantly.
- **ATS Keyword Compatibility Checker**: Paste any job description to get an instant match score (0-100%), keyword-by-keyword analysis, and recommendations.
- **Cover Letter Builder**: Write, live-preview, and export a matching companion cover letter to A4 PDF.
- **Dynamic QR Code**: Generates an scannable QR code on the resume linking directly to the candidate's portfolio or LinkedIn profile.
- **Accordion Section Collapse/Expand**: Easily collapse sections you aren't currently editing for a cleaner workspace.
- **Drag & Drop Reordering**: Reorder education, experience, project, and reference cards by dragging them directly.
- **Real-Time Input Validation**: Inline validation for email, phone, and URLs with helpful visual indicators.

### 6. Client-Side PDF Generation
- Powered by `html2pdf.js` with A4 dimensions (210mm × 297mm) and `scale: 2` high-DPI rendering.
- Automatic page-break avoidance on section cards (`break-inside: avoid`).
- Automatic naming: `[Candidate_Name]_CV.pdf`.
- Dedicated loading indicator modal during generation.
- Full system browser print dialog fallback via `@media print`.

### 7. Offline PWA & 100% Privacy
- Offline editing with Service Worker cache (`sw.js`).
- PWA install dialog on desktop & mobile with iOS Safari "Add to Home Screen" instructions.
- Debounced autosave in `localStorage` with offline JSON Backup & Restore.
- Zero server communication: all photos and personal data stay strictly in your browser.

---

## 📁 Project Structure

```text
CV Maker/
├── index.html              # Semantic HTML5 shell with 12 sections & modal dialogs
├── style.css               # Mobile-first stylesheet (5 templates, dark mode, print rules)
├── script.js               # Reactive state manager, PDF engine, ATS analyzer, PWA hooks
├── data/
│   └── universities.js     # 15 Bangladesh universities verified department database
├── icons/
│   ├── icon-192.png        # PWA 192x192 app icon
│   ├── icon-512.png        # PWA 512x512 app icon
│   └── favicon-32.png      # 32x32 browser tab icon
├── favicon.png             # 64x64 standard favicon
├── manifest.json           # Web App Manifest for standalone PWA installation
├── sw.js                   # Service Worker for offline asset caching
├── firebase.json           # Firebase Hosting configuration for cvmaker-bd.web.app
├── .firebaserc             # Firebase project preset (cvmaker-bd)
├── netlify.toml            # Netlify deployment and security header rules
└── README.md               # Complete project documentation and guides
```

---

## 💻 Local Testing on Windows

### Quick Testing (Direct File Opening)
1. In Windows Explorer, open `D:\CV Maker`.
2. Double-click `index.html` to open directly in Google Chrome, Microsoft Edge, or Firefox.
3. Form editing, template switching, ATS checking, cover letter builder, and live preview work instantly over `file://`.

### Full Testing with PWA & Service Worker
To test Progressive Web App installation, service workers, and offline caching:
1. Open PowerShell in `D:\CV Maker`:
   ```powershell
   python -m http.server 8000
   ```
2. Open your browser and navigate to:
   ```text
   http://localhost:8000
   ```
3. Test PWA install prompts and toggle Dark Mode from the header.
4. Press `F12` and toggle device toolbar to test responsive views across 320px, 375px, 430px, 768px, and desktop widths.

---

## 🌐 Deploy to Firebase Hosting (`cvmaker-bd.web.app`)

The project is preconfigured with `firebase.json` and `.firebaserc` for the domain **`cvmaker-bd.web.app`**.

### 1-Command Deployment:
1. Make sure you have the Firebase CLI installed:
   ```bash
   npm install -g firebase-tools
   ```
   *(Or run directly via `npx firebase-tools` without installing globally)*
2. Log in to your Google / Firebase account:
   ```bash
   firebase login
   ```
3. In [Firebase Console](https://console.firebase.google.com/), create a project with ID **`cvmaker-bd`** (or link to your existing project).
4. Run deploy inside `D:\CV Maker`:
   ```bash
   firebase deploy
   ```
5. Your CV Maker website is now live at:
   - **`https://cvmaker-bd.web.app/`**
   - **`https://cvmaker-bd.firebaseapp.com/`**

---

## 🚀 Netlify Deployment Guide

Zero build steps or npm installations needed:

### Drag-and-Drop Deployment
1. Log in to [Netlify](https://app.netlify.com/).
2. Navigate to **Sites** and drag the entire `D:\CV Maker` folder into the Netlify drop zone.
3. Your site publishes instantly over HTTPS. You can also connect a custom domain under Site Settings.
