# 🚀 JobTrack — Full-Stack Job Application Tracker & CRM

**JobTrack** is a modern, dark-themed job application management system and CRM designed to help developers and job seekers organize their job hunt, manage recruiter relationships, track interview rounds, and schedule automated follow-ups with interactive calendar synchronization.

---

## 🌟 Key Features

- **📊 Comprehensive Command Center & CRM**:
  - Track jobs across stages: `Applied`, `Interviewing`, `Assignment`, `Offer`, `Rejected`, `Ghosted`.
  - Real-time pipeline metrics: response rate, interview conversion, offer rate, and monthly volume.
  - Search, filter by status or platform, and sort applications on the fly.

- **📅 Interactive Calendar & Note-Taking**:
  - Full-featured monthly interactive calendar (`/calendar`).
  - Add date-by-date notes, interview prep questions, and reminders with custom tags (`Reminder`, `Interview`, `Prep`, `Follow-up`).
  - Automatically displays job milestones, applied dates, and scheduled follow-ups side-by-side with the calendar grid.

- **⏰ Automated Notice Reminder & Calendar Sync**:
  - Set a **Follow-up / Notice Reminder Date** and custom note when creating or editing applications.
  - Automatically schedules linked calendar reminder notes and keeps them in two-way synchronization during edits or deletions.
  - Prevents past date selection with instant toast feedback.

- **📬 Smart Follow-ups & Deadlines Hub**:
  - Categorizes follow-ups automatically into **Overdue**, **Due Today**, **Tomorrow**, and **Upcoming**.
  - Color-coded alerts and priority badges so opportunities never go cold.

- **📈 Real-Time Analytics & Funnel Breakdown**:
  - Stage conversion percentages and visual pipeline progress bars.
  - Platform source distribution (LinkedIn, Indeed, Company Site, Referral).

- **👤 User Profile & Authentication**:
  - Powered by **Better Auth** with secure session cookies.
  - User profile page (`/profile`) allowing users to update avatar, bio, job title, and location.

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, React 19)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Auth Client**: Better Auth Client
- **State & Data**: Unified client-side reactive store with localStorage & backend API synchronization

### Backend (`/server`)
- **Runtime**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Database / Auth**: Better Auth with MongoDB / relational store
- **Security**: CORS, cookie-based session authentication, and environment-driven configs

---

## 📁 Project Structure

```
job-tracker/
├── client/                     # Next.js Frontend Application
│   ├── app/
│   │   ├── layout.js           # Root layout
│   │   ├── page.js             # Dynamic landing page & live demo board
│   │   ├── calendar/           # Interactive Calendar & note taking page
│   │   ├── profile/            # User profile view & edit page
│   │   ├── about/              # About us page
│   │   ├── login/              # Sign in page (redirects to /dashboard)
│   │   ├── signup/             # Registration page
│   │   └── dashboard/          # Authenticated command center
│   │       ├── page.js         # Main dashboard overview & table
│   │       ├── applications/   # Full applications CRM list & filter
│   │       ├── followups/      # Smart follow-up deadlines view
│   │       ├── statistics/     # Live conversion analytics & funnel
│   │       ├── settings/       # Account & notification preferences
│   │       └── job/[id]/       # Comprehensive single job details page
│   ├── components/             # Reusable UI components (Navbar, Sidebar, Modals, etc.)
│   ├── lib/                    # API helpers, data store, calendar sync, auth client
│   └── .gitignore
│
└── server/                     # Express.js Backend API
    └── .gitignore
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18.17+ or v20+)
- **npm** or **yarn** / **pnpm**

---

### 2. Frontend Setup (`client`)

```bash
cd client

# Install dependencies
npm install

# Create environment file
# .env
NEXT_PUBLIC_SERVER_URL=http://localhost:4000

# Start development server
npm run dev
```

The frontend will be running at [http://localhost:3000](http://localhost:3000).

---

### 3. Backend Setup (`server`)

```bash
cd server

# Install dependencies
npm install

# Start backend server
npm run dev
```

The backend API will be running at [http://localhost:4000](http://localhost:4000).

---

## 🌐 Routes Overview

| Route | Description |
| :--- | :--- |
| `/` | Landing page with live pipeline preview and feature showcase |
| `/calendar` | Interactive full-month calendar with date notes and job details |
| `/about` | About the JobTrack platform and mission |
| `/profile` | User profile management and details editing |
| `/login` | User authentication (redirects directly to `/dashboard`) |
| `/signup` | User account registration |
| `/dashboard` | Main command center with quick metrics, recent jobs, and widgets |
| `/dashboard/applications` | Dedicated job applications CRM with filtering and search |
| `/dashboard/followups` | Follow-up deadlines grouped by urgency |
| `/dashboard/statistics` | Conversion rates, stage funnels, and channel statistics |
| `/dashboard/job/:id` | Full job details, recruiter contact, and interview journal |

---

## 📄 License

This project is licensed under the MIT License.
