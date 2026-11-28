# Anish Shenoy — Engineering Portfolio Website

A ready-to-use **static, responsive multipage website** built with HTML, CSS and vanilla JavaScript. No paid services, npm installation, or build step required.

## Start here

1. Extract the ZIP.
2. Open the extracted `anish-shenoy-portfolio-complete` folder in VS Code.
3. Double-click `index.html` to preview in your browser (or use VS Code Live Server).
4. You can deploy **immediately** as a static website on GitHub Pages.

## Pages included

- `index.html` — homepage and quantified project highlights
- `about.html` — professional biography and leadership
- `experience.html` — SUNY RF / WISE / TMHNA, Zepto, earlier experience
- `projects.html` — project gallery with searchable category filters
- `project-ims-dealer.html` — IMS & Dealer Inventory Tool Consolidation
- `project-pod-lookup.html` — Logistics Lookup & POD Retrieval
- `project-international-planning.html` — International Logistics Planning Automation
- `project-expedite.html` — Expedite Shipment Request Automation
- `project-warehouse-reporting.html` — IMS Inventory Reporting & Email Automation
- `project-shipment-activity.html` — Daily Shipment Activity Reporting
- `project-eco-tech-rover.html` — 2023–2024 undergraduate capstone
- `publications.html` — 2026 IEOM World Congress paper (full PDF included)
- `education.html` — degrees, coursework, certifications, skills
- `resume.html` — PDF preview and download
- `contact.html` — email, LinkedIn, phone
- `404.html` — custom not-found page
- `assets/css/style.css` — global styling and responsive layout
- `assets/js/site.js` — mobile menu, project filters, search, footer year
- `assets/resume/Anish_Shenoy_Resume.pdf` — your supplied resume
- `assets/publications/Anish_Shenoy_IEOM_2026_Conference_Paper.pdf` — PDF of your uploaded IEOM conference paper
- `.nojekyll` — tells GitHub Pages to serve files as provided

## Customize content

HTML pages are already filled with your information. To edit, open the appropriate `.html` file in VS Code, search for a section or phrase, replace text between its HTML tags, and Save. Refresh browser to see changes.

- **Name, heading, and stats:** `index.html`
- **Biography:** `about.html`
- **Experience:** `experience.html`
- **Project descriptions:** individual `project-*.html` files
- **Project gallery cards:** `projects.html`
- **Publication:** `publications.html`
- **Education and skills:** `education.html`
- **Colors and spacing:** `assets/css/style.css` (variables at top)
- **Resume:** replace `assets/resume/Anish_Shenoy_Resume.pdf` with the same filename; all links continue to work
- **Contact info:** search-replace the email, phone, and LinkedIn URL in `contact.html`, and replace details in the resume PDF separately

### Important content notes

- The actual uploaded paper is **An Automated Inventory Information Retrieval and Distribution Center Reporting System for Manufacturing Logistics: A Case Study** (five authors: Anish Shenoy · Joshua Lee · Don Tripp · Linda Andrus · Yong Wang), and is associated with the **IMS & Dealer Inventory** project, not the POD lookup project. The paper reports 672.2s to 1.4s average user-facing refresh time across five trials (99.79%).
- The `$34K` project savings is clearly presented as an **estimated annual internal saving**, not cash received. The ~96% time reduction is based on two hours down to five minutes.
- Approx. `$2.5M` in submitted transactions is **under reconciliation**, not confirmed recovered revenue.
- **Inbound standard-work draft** and **Canada LTL rate-matrix project** are intentionally excluded from the completed-project library.
- **Ongoing invoice reconciliation** is not presented as a completed case study; it is correctly described as ongoing experience.
- The shipment activity tool is described as **manually run** and measures previous-day mailbox conversations by their current folder, not verified shipment completion time.
- No confidential business data, internal file paths, private form URLs, customer names, code, or internal dashboards have been included.
- No copyrighted employer logos are included.
- The uploaded full conference paper is included under `assets/publications/Anish_Shenoy_IEOM_2026_Conference_Paper.pdf`; no unverified DOI or external proceedings URL has been added.

**Before publishing publicly:** confirm authorization to disclose company-related metrics, project details, employer relationships, and your phone number. Edit or remove any details that are not approved; public GitHub repositories and GitHub Pages are accessible to everyone. Review resume dates/education labels against your latest records.

## Publish free with GitHub Pages

### Option A: A personal URL, easiest to put on a resume

1. Sign in to [github.com](https://github.com/).
2. Create a new **public** repository named `YOUR-GITHUB-USERNAME.github.io` (exact username).
3. In VS Code, open this extracted folder. Upload **the files and folders INSIDE it** to the repository root (`index.html`, `assets/`, `projects.html`, etc.)—do not upload only the `.zip` or wrap everything inside another folder.
4. Open your GitHub repository: **Settings → Pages → Build and deployment**.
5. Choose **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
6. After GitHub publishes the site, open `https://YOUR-GITHUB-USERNAME.github.io/`.

### Option B: A regular project repository

If your repository is named `engineering-portfolio`, the URL will be `https://YOUR-GITHUB-USERNAME.github.io/engineering-portfolio/` after enabling Pages. All internal links are relative and work on either setup.

See official docs: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Design and performance

- Pure HTML/CSS/JavaScript; no framework, bundler, or backend.
- Responsive navigation, mobile layout, keyboard focus styling, and reduced-motion support.
- All visuals are CSS/HTML, not business screenshots or unlicensed stock art.
- Uses Google Fonts if available, falling back to system fonts offline.
- Contact uses mailto, tel, and LinkedIn links; no third-party form or collection of user messages.

## Editing tips

**To update your homepage heading:** open `index.html`, search for `Better systems.` and edit the `<h1>`.

**To change accent color:** open `assets/css/style.css`, change `--mint:#10a78c;` at the top.

**To add a new case study:** duplicate a `project-*.html` file, change its title and body, add a new project card to `projects.html`, and link it where needed. Do not include internal file identifiers or sensitive data.

## License / use

This site was generated for Anish Shenoy’s portfolio use. Content based on supplied resume and project descriptions. Please verify final public-facing content before deployment.

## Requested November 27, 2026 edits

- Removed three unlabeled square/arrow decorations from project-card banners while preserving the existing look and labeled homepage diagram.
- Project gallery split into **TMHNA Projects** (six completed industry case studies) and **Bachelor’s Final-Year Project** (Eco Tech Rover). Project search and filters still work across both groups.
- Added an **approximately $2.5M in transactions identified and submitted for reconciliation** highlight, explicitly not representing recovered revenue or a completed project.
- Updated IEOM paper title, full five-author list, event dates and trial-based measurement to match the actual uploaded conference paper; added its PDF.
