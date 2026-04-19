<p align="center">
  <img src="assets/banner.png" alt="Java Inputs Masterclass Banner" width="100%" />
</p>

<h1 align="center">☕ Java Inputs Masterclass</h1>

<p align="center">
  <strong>An interactive, beautifully-designed web app to master every way of taking input in Java.</strong>
</p>

<p align="center">
  <a href="https://agrshubham.github.io/Learn-Java-Inputs/"><img src="https://img.shields.io/badge/🌐_Live_Demo-GitHub_Pages-34d399?style=for-the-badge" alt="Live Demo" /></a>
  <a href="#-features"><img src="https://img.shields.io/badge/Lessons-8-38bdf8?style=for-the-badge" alt="8 Lessons" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react&logoColor=white" alt="React 18" /></a>
  <a href="#-tech-stack"><img src="https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 5" /></a>
  <a href="#-license"><img src="https://img.shields.io/badge/License-MIT-fbbf24?style=for-the-badge" alt="MIT License" /></a>
</p>

<br/>

## 📖 About

**Java Inputs Masterclass** is a sleek, dark-themed interactive learning platform built with React. It teaches Java beginners (and refreshes experienced developers) on **every method of reading user input** in Java — from `Scanner` to `BufferedReader` to command-line arguments.

Each lesson includes:
- 📚 **Theory** — concise explanations of the concept
- 💻 **Syntax-highlighted code** — real, runnable Java examples
- 🎯 **Practice quiz** — instant feedback to test your understanding
- 🏆 **Score tracker** — gamified progress across all lessons

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎨 **Dark IDE Theme** | A premium dark interface inspired by modern code editors |
| 📝 **8 In-Depth Lessons** | Covering Scanner (String, int, double, boolean, char, long, byte, short), BufferedReader, Command-Line Args, and multi-input parsing |
| 🖍️ **Syntax Highlighting** | Java code blocks with keyword, class, string, number, and comment coloring |
| 🧠 **Interactive Quizzes** | Multiple-choice questions with instant correctness feedback and explanations |
| 🏆 **Score Tracking** | Keep track of how many quizzes you've aced |
| 📋 **Cheatsheet** | A quick-reference table of all Scanner/BufferedReader methods with return types |
| ⚠️ **Common Gotchas** | A curated list of the most frequent Java input pitfalls |
| 📱 **Responsive Layout** | Sidebar navigation adapts to different screen sizes |

---

## 🗂️ Lessons Overview

| # | Lesson | Topics Covered |
|---|---|---|
| 1 | 📝 Scanner — String Input | `nextLine()`, `next()`, `sc.close()` |
| 2 | 🔢 Scanner — Integer Input | `nextInt()`, InputMismatchException, newline gotcha |
| 3 | 🔣 Scanner — Double & Float | `nextDouble()`, `nextFloat()`, precision differences |
| 4 | ✅ Scanner — Boolean & Char | `nextBoolean()`, `next().charAt(0)` trick |
| 5 | 🔭 Scanner — Long, Byte & Short | `nextLong()`, `nextByte()`, `nextShort()`, ranges |
| 6 | ⚡ BufferedReader — Fast Input | `readLine()`, `parseInt()`, `throws IOException` |
| 7 | 💻 Command-Line Arguments | `String[] args`, argument parsing, bounds checking |
| 8 | 🎯 Multiple Inputs on One Line | `split()`, `StringTokenizer`, Scanner chaining |

---

## 🛠️ Tech Stack

- **[React 18](https://react.dev/)** — Component-based UI with hooks (`useState`)
- **[Vite 5](https://vitejs.dev/)** — Lightning-fast dev server and build tool
- **Vanilla CSS-in-JS** — All styling via inline styles for zero-dependency design
- **JavaScript (JSX)** — No TypeScript, keeping it simple and accessible

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/AgrShubham/Learn-Java-Inputs.git
cd Learn-Java-Inputs

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be live at **http://localhost:5173** 🎉

### Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 📁 Project Structure

```
Learn-Java-Inputs/
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Pages auto-deploy workflow
├── assets/
│   └── banner.png          # README banner image
├── src/
│   ├── App.jsx             # Main app — lessons, quizzes, cheatsheet, UI
│   └── main.jsx            # React entry point
├── index.html              # HTML shell
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies & scripts
└── HowItWorks.txt          # How the project was set up (documentation)
```

---

## 🖼️ Screenshots

<details>
<summary>🏠 <strong>Lesson View</strong> — Theory + Code + Quiz</summary>
<br/>
Each lesson has a theory section, a syntax-highlighted Java code block styled like a code editor (with macOS-style window dots), and an interactive quiz with instant feedback.
</details>

<details>
<summary>📋 <strong>Cheatsheet</strong> — Quick Reference Table</summary>
<br/>
A full reference table listing every Scanner and BufferedReader method, its return type, and usage notes — plus a "Common Gotchas" section for frequent mistakes.
</details>

---

## 🤝 Contributing

Contributions are welcome! Here are some ideas:

- 🆕 **Add more lessons** — File I/O, `DataInputStream`, `Console` class
- 🎨 **UI improvements** — Animations, mobile-first responsive design
- 🌐 **Deploy** — Host on GitHub Pages, Netlify, or Vercel
- 🧪 **Add tests** — Unit tests for quiz logic

```bash
# Fork → Branch → Commit → Push → Pull Request
git checkout -b feature/my-awesome-feature
git commit -m "Add: my awesome feature"
git push origin feature/my-awesome-feature
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Made with ❤️ and ☕ for Java learners everywhere
</p>
