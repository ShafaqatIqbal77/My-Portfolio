diff --git a/README.md b/README.md
index ca6aee3..e12eb97 100644
--- a/README.md
+++ b/README.md
@@ -1,93 +1,109 @@
-# 🌟 Personal Portfolio Website
-
-A modern, highly interactive, and fully responsive personal portfolio website built with React, Vite, and Tailwind CSS. This portfolio showcases my projects, skills, and experience using stunning animations and a sleek dark/light mode UI.
-
-## 🚀 Live Demo
-
-[View Live Portfolio](https://shafaqatiqbal77.github.io/My-Portfolio) *(Note: Update this link when deployed)*
-
-## ✨ Features
-
-- **Modern & Premium UI:** Glassmorphism, smooth animations, and beautiful gradients.
-- **Fully Responsive:** Optimized for all devices (Mobile, Tablet, Desktop) ensuring a seamless experience.
-- **Interactive Elements:** Typing effects, particle backgrounds, hover interactions, and custom cursors.
-- **Dynamic Content:** Showcases projects with modals, timeline-based experience/education, and animated skill bars.
-- **Theme Support:** Clean Dark and Light mode support.
-- **Performance Optimized:** Built with Vite for lightning-fast Hot Module Replacement (HMR) and optimized production builds.
-
-## 🛠️ Technologies Used
-
-- **Frontend Framework:** [React.js](https://reactjs.org/) (via [Vite](https://vitejs.dev/))
-- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-- **Animations:** [Framer Motion](https://www.framer.com/motion/)
-- **Icons:** [Lucide React](https://lucide.dev/)
-- **Forms/Email:** React Hook Form, EmailJS
-- **Other Tools:** React Scroll, Canvas Confetti
-
-## 💻 Getting Started
-
-Follow these simple steps to set up the project locally on your machine.
-
-### Prerequisites
-
-Ensure you have Node.js installed on your system.
-- [Node.js](https://nodejs.org/en/download/) (v14 or higher recommended)
-
-### Installation
-
-1. **Clone the repository:**
-   ```bash
-   git clone https://github.com/ShafaqatIqbal77/My-Portfolio.git
-   ```
-
-2. **Navigate to the project directory:**
-   ```bash
-   cd My-Portfolio
-   ```
-
-3. **Install dependencies:**
-   ```bash
-   npm install
-   ```
-
-4. **Start the development server:**
-   ```bash
-   npm run dev
-   ```
-
-5. **Open your browser:**
-   Navigate to `http://localhost:5173` to view the application locally.
-
-## 📂 Project Structure
-
-```text
-My-Portfolio/
-├── public/                 # Static assets (favicon, etc.)
-├── src/
-│   ├── assets/             # Images and local media
-│   ├── components/         # Reusable React components
-│   │   ├── animations/     # Framer motion & particle background effects
-│   │   ├── layout/         # Navbar, Footer, Custom Cursor, etc.
-│   │   ├── sections/       # Main page sections (Hero, About, Projects, Contact, etc.)
-│   │   └── ui/             # UI Components (Buttons, Modals, Badges)
-│   ├── context/            # React Context (e.g., ThemeContext)
-│   ├── data/               # Local data files (projects, skills, personal info)
-│   ├── App.jsx             # Main application layout component
-│   ├── index.css           # Global Tailwind CSS and custom styles
-│   └── main.jsx            # Application entry point
-├── package.json            # Project metadata and dependencies
-├── tailwind.config.js      # Tailwind CSS configuration
-└── vite.config.js          # Vite configuration
+# My Portfolio
+
+Personal portfolio website built with Vite, React, and Tailwind CSS, containerized with a multi-stage Docker build, and deployed to a `kubeadm` Kubernetes cluster on AWS EC2 via GitHub Actions.
+
+> **Note:** The Kubernetes manifest (`portfolio.yaml`) lives on the control plane (master) node and is **not** stored in this repository.
+
+## Tech Stack
+
+- **Frontend:** React 19, Vite 8, Tailwind CSS 3.4
+- **UI & Motion:** Framer Motion, Lucide React, AOS, Swiper, Typed.js, tsParticles, Three.js, Canvas Confetti
+- **Forms & UX:** React Hook Form, EmailJS, React Hot Toast, React Scroll, React Router DOM
+- **Linting:** ESLint 10
+- **Containerization:** Docker multi-stage build (`node:22-alpine` build stage, `nginx:alpine` runtime stage)
+- **Registry:** Docker Hub (`shafaqatiqbal/portfolio`, tagged with the commit SHA)
+- **Orchestration & Cloud:** `kubeadm` Kubernetes cluster on AWS EC2 (1 control plane, 1 worker) — Deployment with 2 replicas exposed via a `NodePort` Service on port `30080`
+- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`)
+
+## Architecture
+
+```mermaid
+flowchart LR
+    Dev["Push to main"] --> GHA["GitHub Actions (ubuntu-latest)"]
+    GHA -->|"docker push"| DH["Docker Hub (shafaqatiqbal/portfolio:commit-sha)"]
+    GHA -->|"SSH + kubectl set image"| CP["EC2 Control Plane (kubeadm)"]
+
+    subgraph Cluster["kubeadm Cluster on AWS EC2 (1 control plane, 1 worker)"]
+        CP --> Deploy["Deployment: portfolio (2 replicas)"]
+        Worker["EC2 Worker Node"] --- Deploy
+        DH -.->|"image pull"| Deploy
+        Svc["NodePort Service (port 30080)"] --> Deploy
+    end
+```
+
+## Run Locally
+
+### Using npm
+
+Prerequisites: Node.js (`node:22-alpine` is used in Docker builds).
+
+```bash
+git clone https://github.com/ShafaqatIqbal77/My-Portfolio.git
+cd My-Portfolio
+npm install
+npm run dev
+```
+
+Available scripts from `package.json`:
+
+| Command | Description |
+| --- | --- |
+| `npm run dev` | Start the Vite development server (default `http://localhost:5173`) |
+| `npm run build` | Build production assets into `dist/` |
+| `npm run preview` | Preview the production build locally |
+| `npm run lint` | Run ESLint across the repository |
+
+### Using Docker
+
+The `Dockerfile` uses a multi-stage build: `node:22-alpine` installs dependencies and runs `npm run build`, then `nginx:alpine` serves `/app/dist` from `/usr/share/nginx/html`.
+
+```bash
+docker build -t shafaqatiqbal/portfolio:local .
+docker run --rm -p 8080:80 shafaqatiqbal/portfolio:local
