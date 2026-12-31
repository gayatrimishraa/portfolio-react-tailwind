# Gayatri Mishra — AI/ML & Cloud Engineer Portfolio

Personal engineering portfolio of **Gayatri Mishra**, a Computer Science student specializing in Cloud Computing at RV University, showcasing projects across AI/ML, AWS serverless architectures, DevOps platforms, and cloud security.

**Live Website:** [portfolio-react-tailwind-gules.vercel.app](https://portfolio-react-tailwind-gules.vercel.app/)  
**GitHub:** [github.com/gayatrimishraa](https://github.com/gayatrimishraa)  
**LinkedIn:** [linkedin.com/in/gayatri-mishraa](https://www.linkedin.com/in/gayatri-mishraa/)

---

## Features

- **Minimal dark-first editorial design** built around a deep charcoal canvas (`#0A0A0B`), restrained electric blue accent (`#60A5FA`), subtle hairline borders, and strong typographic hierarchy (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Custom SVG architecture diagrams** created for the hero and each featured project instead of stock photography or generic placeholders.
- **Featured project case studies** with dedicated detail routes (`/projects/:slug`) presenting overview, problem, solution, architecture breakdown, features, contributions, and technology stack.
- **Centralized portfolio data** inside `src/data/portfolioData.js` for straightforward updates.
- **Accessible & responsive layout** with sticky navigation, active section highlighting, keyboard-friendly mobile drawer, skip link, focus rings, and `prefers-reduced-motion` support.
- **Resume integration** with both View and Download actions connected to `public/resume.pdf`.
- **Validated EmailJS contact form** with real loading, success, and error states plus one-click email copy.

---

## Featured Projects

1. **Carbon-Aware Serverless Scheduler** *(Solo, 2026)* — Multi-region AWS Lambda scheduling system with Ridge regression forecasting (NumPy), FastAPI REST API, EventBridge triggers, DynamoDB, AWS SAM IaC, GitHub Actions, and CloudWatch monitoring. ([Source](https://github.com/gayatrimishraa/carbon-scheduler))
2. **NEXEL — Cloud Deployment Platform** *(Team of 4, 2026)* — Distributed Git-to-cloud deployment platform with Docker, AWS ECS Fargate, Apache Kafka, Socket.IO real-time build logs, AWS S3, Node.js reverse proxy, and DeepSeek-based LLM log analyzer. ([Source](https://github.com/gayatrimishraa/nexel))
3. **RTaaS — Red Team as a Service** *(Team of 4, 2026)* — Cloud-native security testing platform inside an isolated AWS VPC with IAM policies, Dockerized modules, Flask backend, React dashboard, WebSocket telemetry, and serverless Lambda/S3 CVSS PDF reporting. ([Source](https://github.com/gayatrimishraa/Rtaas))

---

## Tech Stack

- **Framework:** React 18, Vite 5
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v7
- **Icons:** Lucide React
- **Contact Form:** EmailJS (`@emailjs/browser`)
- **Notifications:** Radix UI Toast (`@radix-ui/react-toast`)
- **Utilities:** `clsx`, `tailwind-merge`, `class-variance-authority`
- **Deployment:** Vercel

---

## Project Structure

```text
public/
├── favicon.svg              # GM. monogram favicon
└── resume.pdf               # Resume PDF served at /resume.pdf
src/
├── components/
│   ├── illustrations/
│   │   ├── CarbonSchedulerVisual.jsx
│   │   ├── NexelVisual.jsx
│   │   └── RtaasVisual.jsx
│   ├── ui/
│   │   ├── toast.jsx
│   │   ├── toaster.jsx
│   │   └── use-toast.jsx
│   ├── About.jsx
│   ├── Achievements.jsx
│   ├── Certifications.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── HeroVisual.jsx
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── ProjectShowcase.jsx
│   ├── SectionHeader.jsx
│   └── Skills.jsx
├── data/
│   └── portfolioData.js     # Centralized content source
├── hooks/
│   └── useReveal.js         # IntersectionObserver reveal hook
├── lib/
│   └── utils.js
├── pages/
│   ├── Home.jsx
│   ├── NotFound.jsx
│   └── ProjectDetail.jsx
├── App.jsx
├── index.css
└── main.jsx
```

---

## Local Development

```bash
# Clone the repository
git clone https://github.com/gayatrimishraa/portfolio-react-tailwind.git
cd portfolio-react-tailwind

# Install dependencies
npm install

# Start the development server
npm run dev

# Run lint checks
npm run lint

# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

---

## Environment Variables & EmailJS Setup

Create a `.env` file in the project root (ignored by Git) and configure your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

> For backward compatibility with existing deployments, the contact form also falls back to `VITE_SERVICE_ID`, `VITE_TEMPLATE_ID`, and `VITE_PUBLIC_KEY`.

Ensure your EmailJS template expects the following form field names:
- `name` — sender's name
- `email` — sender's email address
- `message` — message body

If environment variables are missing, the form displays a clear error state and directs visitors to email directly instead of showing a fake success message.

---

## Resume PDF Placement

The **View Resume** and **Download Resume** buttons in the hero link to `/resume.pdf`.

To update your resume:
1. Replace `public/resume.pdf` with your latest PDF file.
2. Keep the filename exactly `resume.pdf` (or update `resumePath` in `src/data/portfolioData.js`).
3. Rebuild and deploy.

---

## Deployment on Vercel

1. Push the branch to GitHub.
2. Import or connect the repository in [Vercel](https://vercel.com/).
3. Configure the build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add your EmailJS environment variables under **Project Settings → Environment Variables**.
5. For React Router client-side routes (such as `/projects/:slug`), ensure SPA fallback rewrites are configured. This repository includes `vercel.json` with a catch-all rewrite to `/index.html`.

---

## License

This repository is maintained as a personal portfolio project by Gayatri Mishra.
