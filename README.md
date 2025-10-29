# Next.js Template - [![Use this template](https://img.shields.io/badge/GitHub-Use%20this%20template-blue?logo=github)](https://github.com/jdaniel96/nextjs-template/generate)

A reusable **Next.js 16** starter template built with **React 19**, **TypeScript**, **Tailwind CSS 4** and **Shadcn UI**, featuring a pre-configured setup for **ESLint**, **Prettier**, **Husky** and **Commitlint**.

This template provides a solid foundation for scalable, maintainable, and consistent web applications — saving setup time for future projects.

---

## 📚 Tech Stack

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)

---

## 🚀 Getting Started

### 1️⃣ Use this template

Click **[![Use this template](https://img.shields.io/badge/GitHub-Use%20this%20template-blue?logo=github)](https://github.com/jdaniel96/nextjs-template/generate) → Create a new repository** on GitHub  
or clone it manually:

```bash
git clone https://github.com/jdaniel96/nextjs-template.git your-project-name
```

```bash
cd your-project-name
```

### 2️⃣ Install dependencies

```bash
pnpm install
```

> ⚠️ Only `pnpm` is allowed as the package manager (validated by the `preinstall` script).

### 3️⃣ Start development

```bash
pnpm dev
```

Visit **http://localhost:3000** to start developing.

---

## 📜 Scripts

| Script            | Description                                                   |
| ----------------- | ------------------------------------------------------------- |
| `pnpm dev`        | Starts the project in development mode.                       |
| `pnpm build`      | Compiles and builds the project for production.               |
| `pnpm start`      | Runs the production build.                                    |
| `pnpm lint`       | Runs ESLint with cache enabled.                               |
| `pnpm lint:fix`   | Automatically fixes lint issues.                              |
| `pnpm type-check` | Runs TypeScript type checking.                                |
| `pnpm pretty`     | Formats code using Prettier.                                  |
| `pnpm check-code` | Runs Prettier, ESLint (with auto-fix), and TypeScript checks. |
| `pnpm prepare`    | Sets up Husky for Git hooks.                                  |
| `pnpm preinstall` | Ensures `pnpm` is the package manager.                        |

---

## 🧠 Code Quality

This template enforces strict code quality and consistency using:

- [ESLint](https://eslint.org/) — static analysis and best practices
- [Prettier](https://prettier.io/) — code formatting
- [EditorConfig](https://editorconfig.org/) — consistent editor settings
- [Commitlint](https://commitlint.js.org/) + [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) — structured commit messages
- [Husky](https://typicode.github.io/husky/) + [Git Hooks](https://git-scm.com/docs/githooks) — automated validation before commits

---

## 🧩 Commit Convention

Commits follow the **[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/#specification)** specification.

### ✅ Format

```bash
<type>(optional scope): <description>
```

**Example:**

```bash
chore(config): add ESLint and Prettier setup
```

### 🧱 Commit Types and Usage

| Type         | Used for                                          |
| ------------ | ------------------------------------------------- |
| **feat**     | ✨ Add a new feature or component.                |
| **fix**      | 🐛 Fix a bug or issue.                            |
| **docs**     | 📝 Documentation updates only.                    |
| **style**    | 💅 Code formatting or style changes (no logic).   |
| **refactor** | ♻️ Code restructuring without changing behavior.  |
| **perf**     | ⚡ Performance improvements.                      |
| **test**     | ✅ Add or update tests.                           |
| **build**    | 🏗️ Build process or dependency updates.           |
| **ci**       | ⚙️ CI/CD configuration updates.                   |
| **chore**    | 🧹 Maintenance tasks (config, scripts, or setup). |
| **revert**   | ⏪ Revert a previous commit.                      |

> The **optional scope** can indicate an area or ticket number (e.g., `auth`, `ui`, `COR-681`).

---

## 🧩 Recommended VSCode Plugins

| Plugin                                                                                                     | Description                           |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)                       | Linting and inline errors             |
| [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)                     | Code formatting                       |
| [EditorConfig](https://marketplace.visualstudio.com/items?itemName=EditorConfig.EditorConfig)              | Keeps editor settings consistent      |
| [Error Lens](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens)                     | Highlights inline errors and warnings |
| [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) | Tailwind class autocomplete           |

---

## 🧱 Version Support

| Tool        | Version                                                   |
| ----------- | --------------------------------------------------------- |
| **Node.js** | [LTS (>= 22)](https://github.com/nodejs/LTS#lts-schedule) |
| **Git**     | >= 2.48.1                                                 |
| **pnpm**    | Recommended                                               |

---

## 🧹 Best Practices

- Run `pnpm check-code` before pushing changes.
- Write commits in English following the Conventional Commit format.
- Keep PRs small, focused, and easy to review.
- Include demo videos or screenshots for UI changes.
- Keep configurations and scripts consistent across projects.

---

_© 2025 — Next.js Template_
