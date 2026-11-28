# Eduvidh - Website & Business Platform

Official responsive business website for **Eduvidh** (IT Staffing, Payroll Support, Vendor Partnerships, Training, Placement Assistance, and IT Projects).

---

## 🛠️ Technology Stack & Runtime

- **Frontend**: React 19 + Vite 8 (SPA Architecture)
- **Styling**: Modern CSS3, Tailored Responsive Grid & Flexbox, Framer Motion for Animations
- **Typography**: Plus Jakarta Sans
- **State & Data Layer**: Local resilient entity database engine (HTML5 Web Storage + IndexedDB) with auto-seeding
- **Package Manager**: npm

---

## 🚀 Local Development & Build Commands

### 1. Prerequisites
- Node.js (v18+ recommended)
- npm (v9+ recommended)

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
The application will launch locally at `http://localhost:5173`.

### 4. Create Production Build
```bash
npm run build
```
Production build artifacts will be output to the `dist/` directory.

### 5. Preview Production Build Locally
```bash
npm run preview
```

---

## ⚙️ Environment Variables (.env)

The following environment variables can be configured:

| Variable | Description | Default / Example |
| :--- | :--- | :--- |
| `VITE_APP_NAME` | Website brand name | `Eduvidh` |
| `VITE_API_URL` | Backend API URL (optional) | `http://localhost:5001/api` |
| `VITE_USE_LOCAL_STORAGE` | Use internal offline storage | `true` |
| `VITE_APP_ENV` | Environment mode | `development` / `production` |

---

## 📁 Key File Locations & Content Management

- **Navigation & Page Structure**: `src/App.jsx`
- **Branding Assets (Logos & Favicons)**:
  - `src/assets/logo_horizontal.webp` - Navbar & Header brand logo
  - `src/assets/logo_transparent.webp` - Full stacked logo
  - `public/favicon.svg` & `public/favicon.ico` - Browser tab icons
  - `public/og-image.png` - Social media sharing card
- **Content & Seed Data**:
  - `src/services/db/initialData.js` - Central text content, services list, home banner, and contact settings
  - `src/services/db/localStorageDb.js` - Data persistence engine (`eduvidh_admin_` namespace)
- **Sections**:
  - `src/components/HeroSection/` - Homepage banner with direct enquiry CTAs
  - `src/components/AboutSection.jsx` - About Eduvidh introduction & core pillars
  - `src/components/ServicesSection.jsx` - The 6 core Eduvidh services
  - `src/components/ForCompaniesSection.jsx` - Dedicated company requirements section
  - `src/components/TrainingCareersSection.jsx` - Practical training & career enquiry section
  - `src/components/EngineeringDisciplineSection.jsx` - 4-step "How We Work" process
  - `src/components/ContactPage.jsx` - Interactive enquiry form with validation
  - `src/components/Footer.jsx` - Footer with brand summary, quick links, and services list

---

## 📬 Enquiry Form & Workflow

The enquiry form captures client requirements with real-time feedback:
- **Required Fields**: Full Name, Email, Enquiry Type, Message
- **Optional Fields**: Phone Number, Company Name
- **Enquiry Options**:
  1. `Hiring & Staffing` (Default)
  2. `Payroll Support`
  3. `Vendor Partnership`
  4. `Training`
  5. `Career Opportunities`
  6. `IT Projects`
- **Feedback**: Displays confirmed submission receipt (`Thank you. Your enquiry has been sent.`) and error notifications.
- **Privacy Notice**: Transparent notice below the form ensuring user data privacy.

---

## 🌐 Vercel Deployment Instructions

1. Push this repository to GitHub / GitLab / Bitbucket.
2. In the **Vercel Dashboard**, click **Add New Project** and import the repository.
3. Configure the build settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `softonexa` (or root if deployed from project directory)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Add any production environment variables if required (e.g., `VITE_APP_NAME="Eduvidh"`).
5. Click **Deploy**.
