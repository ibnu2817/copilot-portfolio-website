# Copilot Portfolio Website

A simple template portfolio website application for Ibnu ([@ibnu2817](https://github.com/ibnu2817)), built with **GitHub Copilot** for the MLH Global Hack Week: Open Source Week challenge **"Use GitHub Copilot to Build a Simple Application"**.

Challenge page: https://www.mlh.com/events/global-hack-week-open-source-week-1e/challenges/01a217c9-51ac-c13e-e9cf-3b31fe978500

## Live demo

https://ibnu2817.github.io/copilot-portfolio-website/

## What it is

A responsive, beginner-friendly portfolio website made with plain HTML, CSS, and JavaScript — no frameworks or external libraries. It is a template: replace the starter text and project cards with your own background, skills, and work.

## Features

- Header with navigation (About, Skills, Projects, Contact)
- Hero section with calls to action and a highlights card
- About section with a link to the author's GitHub profile
- Skills list (HTML, CSS, JavaScript, Git & GitHub, GitHub Copilot, Codespaces, responsive design, open source)
- Projects section with three project cards: GitHub Skills Exercises, Codespaces Development, and this Copilot Portfolio Website
- Contact form with client-side validation (name, email format, message length), inline error messages, focus moving to the first invalid field, and a success message. The form is a front-end demo and does not send messages anywhere.
- Dark/light mode toggle that respects the visitor's system preference and remembers the chosen theme with `localStorage`
- Responsive layout for mobile, a skip link, visible focus states, and reduced-motion support
- Footer year that updates automatically

## How GitHub Copilot was used

This application was built with GitHub Copilot Chat (Copilot Free) in the author's account:

1. **Prompt:** Copilot was asked to build a simple template portfolio website for a developer named Ibnu (GitHub: ibnu2817) for the MLH challenge, providing complete code in three separate files (`index.html`, `style.css`, `script.js`) using only plain HTML/CSS/JavaScript, with a header/navigation, hero, About, Skills, three project cards, a validated contact form, a footer, responsive layout, and a dark/light mode toggle — kept clean and commented for a beginner.
2. **Generation:** Copilot generated the three files, including the page structure, the light/dark theme variables and responsive styles, and the JavaScript for the theme toggle, form validation, and automatic footer year.
3. **Review:** The generated code was read through before committing. A few selectors and element references were aligned so the files work together consistently (for example, the navigation and section class names in the CSS match `index.html`, and the JavaScript updates the theme toggle's icon, label, and `aria-pressed` state and writes the success message to the form status element).
4. **Commit:** The reviewed files were committed to this repository (`index.html`, `style.css`, `script.js`), and the site is published with GitHub Pages.

## Technologies used

- HTML
- CSS
- JavaScript
- Git & GitHub
- GitHub Copilot
- GitHub Pages

## Project structure

```text
copilot-portfolio-website/
├── index.html   # Page structure and content
├── style.css    # Responsive styles and light/dark themes
├── script.js    # Theme toggle, form validation, footer year
└── README.md    # This file
```

## Run locally

1. Clone or download this repository.
2. Open `index.html` in your browser — no build step or server is required.

Or view the live demo linked above.

## Customize

- Replace the hero, About, and project text in `index.html` with your own details.
- Change the theme colors in the `:root` variables at the top of `style.css`.
- Add your real projects as new `project-card` articles in the Projects section.
