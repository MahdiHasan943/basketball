
# Elite Basketball Website (Frontend Demo)

A premium, high-performance basketball platform built with Next.js. This project serves as a frontend demo with mock data, ready for Supabase backend integration.

## 🚀 Tech Stack

- **Frontend:** Next.js 14+ (App Router)
- **Styling:** Vanilla CSS (CSS Modules) with Global Variables
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Outfit, Inter)
- **State Management:** React Hooks
- **Backend:** (Future) Supabase

## 📂 Folder Structure

```
src/
├── app/                  # Next.js App Router
│   ├── admin/            # Admin Dashboard routes
│   ├── dashboard/        # User Dashboard routes
│   ├── login/            # Login page
│   ├── programs/         # Programs listing page
│   ├── global.css        # Global styles & variables
│   ├── layout.js         # Root layout
│   └── page.js           # Home page
├── components/           # Reusable UI Components
│   ├── Features/         # "Why Choose Us" section
│   ├── Footer/           # Global Footer
│   ├── Hero/             # Hero Section
│   ├── Navbar/           # Global Navigation
│   ├── Programs/         # Programs List
│   └── Sidebar/          # Dashboard Sidebar (if extracted)
└── data/                 # Mock Data for demo purpose
    └── mockData.js
```

## ✨ Features (Demo)

- **Premium UI/UX:** Dark mode, glassmorphism, smooth transitions.
- **Responsive Design:** Fully mobile-optimized.
- **Home Page:** Hero section, Key Features, Program highlights.
- **Programs Page:** Detailed list of training programs.
- **User Dashboard:** View schedule, progress, and active programs.
- **Admin Dashboard:** Overview of users, revenue, and recent registrations.
- **Authentication UI:** Login/Signup forms (UI only).

## 🛠️ How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone <repo-url>
    cd basketball
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in browser:**
    Navigate to [http://localhost:3000](http://localhost:3000)

## 🔌 Supabase Integration (Future)

To integrate Supabase:
1.  Set up Supabase project.
2.  Add `.env` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3.  Replace `mockData.js` imports with Supabase client calls.
4.  Implement Auth Provider for `dashboard` and `admin` routes.

## 🗺️ Roadmap

- [ ] Connect Supabase Auth
- [ ] Implement Real-time Database for Events
- [ ] Add Stripe Payment Gateway
- [ ] Build sophisticated Analytics Dashboard
- [ ] Email Notifications System
