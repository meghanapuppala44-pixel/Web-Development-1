# Beginner Web Development Portfolio

A simple, responsive portfolio website built with plain HTML, CSS, and JavaScript. It is designed as a beginner-friendly internship project that you can personalize and extend.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- About, skills, projects, and contact sections
- CSS-only decorative illustrations (no image downloads or frameworks required)
- A JavaScript greeting button and automatically updated footer year
- Accessible page structure, keyboard focus styles, and reduced-motion support

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and semantic HTML |
| `style.css` | Colors, layout, responsive styles, and decorative illustrations |
| `script.js` | Greeting button and current year |

## Run the project in VS Code

1. Download or clone the project to your computer.
2. Open VS Code.
3. Select **File > Open Folder...** and choose the project folder.
4. Open `index.html` in the Explorer.
5. To preview it, either open `index.html` directly in a browser or install the **Live Server** extension, right-click `index.html`, and select **Open with Live Server**. Live Server refreshes the page when you save changes.

No package installation or build step is needed.

## Personalize the portfolio

1. In `index.html`, replace **Alex Morgan** with your name and edit the introduction.
2. Update the skills and project cards to describe work you have actually completed.
3. Replace `hello@example.com` with your email address.
4. Save the files and refresh the browser (or let Live Server refresh it).

## Upload the project to GitHub

### 1. Create a GitHub repository

1. Sign in at [github.com](https://github.com/).
2. Select the **+** button in the top-right corner, then choose **New repository**.
3. Enter a repository name, such as `internship-portfolio`.
4. Choose **Public** if you want others to view it, or **Private** if you want to limit access.
5. If uploading this existing project, leave **Add a README file**, **.gitignore**, and **license** unchecked to avoid creating files that already exist locally.
6. Select **Create repository** and copy the repository's HTTPS URL. It will look like `https://github.com/YOUR-USERNAME/internship-portfolio.git`.

### 2. Push your project from VS Code

Open **Terminal > New Terminal** in VS Code. Make sure the terminal is in this project folder, then run:

```bash
git status
git add index.html style.css script.js README.md
git commit -m "Create beginner portfolio website"
git branch -M main
```

Check whether this folder already has a remote:

```bash
git remote -v
```

- If no remote is listed, add the URL copied from GitHub:

  ```bash
  git remote add origin https://github.com/YOUR-USERNAME/internship-portfolio.git
  ```

- If `origin` is listed and points to a different repository, change it only if you intend to use the new repository:

  ```bash
  git remote set-url origin https://github.com/YOUR-USERNAME/internship-portfolio.git
  ```

Then upload your commit:

```bash
git push -u origin main
```

GitHub may ask you to sign in or authorize VS Code. Never put your password or access token in the project files.

## Find and share your repository link

After pushing, open the repository on GitHub. Its link will look like:

```text
https://github.com/YOUR-USERNAME/internship-portfolio
```

Replace `YOUR-USERNAME` and `internship-portfolio` with your GitHub username and repository name. You can copy the repository URL from the browser address bar or use the green **Code** button to copy its clone URL.

### Optional: publish the website with GitHub Pages

The GitHub repository link shows your source code. To get a link where people can visit the website:

1. Open the repository on GitHub and select **Settings > Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)` folder, then select **Save**.
4. When publishing finishes, the site URL will look like `https://YOUR-USERNAME.github.io/internship-portfolio/`.
