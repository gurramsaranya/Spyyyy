# 🧭 Tourist Guide – Your Personal Travel Companion

> **"Explore More, Worry Less"**  
> A modern, responsive, interactive full-stack travel guide booking web application connecting tourists with verified local guides across India.

---

## 🌟 Overview & Hackathon Objectives

Traveling to unfamiliar destinations often presents tourists with challenges: navigating intricate temple darshan queues, finding authentic local cuisine without middleman surcharges, negotiating fair transport fares, and ensuring safety.

**Tourist Guide** bridges this gap by connecting travelers with **government-licensed, verified local guides**. The application provides end-to-end trip planning: from destination discovery and verified guide comparison, to transparent budget calculation, customized day-wise itineraries, real-time in-app chat, and verified post-trip reviews.

---

## 👥 Three Specialized User Roles

### 1. 🧳 Tourist
- **Destination Discovery**: Search and filter by name (Tirupati, Hyderabad, Goa, Jaipur, Kerala, Bengaluru), theme, and budget.
- **Guide Exploration**: Compare verified local guides by language, ratings, experience, and transparent daily fees.
- **Booking Engine**: Choose travel dates, traveler count, select services, and view real-time cost estimates. Overlap prevention blocks conflicting dates.
- **Complete Trip Itineraries**: View day-wise sightseeing timelines, food recommendations (pure veg vs regional delicacies), hotel recommendations (budget vs mid-range), and local transport tips.
- **Interactive Budget Planner**: Compare target budget against itemized expense projections with instant surplus/deficit indicator.
- **In-App Messaging**: Real-time communication with guides for meeting points and special dietary/accessibility requirements.
- **Verified Reviews**: Submit 5-star ratings and multi-criteria feedback (guide behavior, pricing fairness, and trip experience) for completed bookings.

### 2. 🗺️ Local Guide
- **Guide Profile Management**: Showcase experience, spoken languages, specialized circuits, daily fees, and bio.
- **Verification Submission**: Upload official tourist license numbers and government credentials for administrative inspection.
- **Booking Requests Inbox**: Review incoming tourist requests with full traveler details, and accept or decline with 1 click.
- **Dynamic Status Progression**: Transition trips from `Pending` &rarr; `Accepted` &rarr; `In Progress` &rarr; `Completed`.
- **Itinerary Builder & Manager**: Prepare day-by-day sightseeing activities with visiting times, authentic restaurant tips, hotel suggestions, and 24/7 emergency contacts.
- **Earnings Calculator**: Real-time tracking of confirmed completed earnings and active tour estimates.

### 3. 🛡️ System Administrator
- **KPI Metrics Dashboard**: Real-time overview of active tourists, registered guides, pending verifications, and booking volume.
- **Guide Verification Queue**: Inspect submitted ID proof licenses (e.g. State Tourism Registration, Central Guide Licenses) and approve/reject credentials.
- **Review Moderation**: Oversight of all tourist feedback with 1-click moderation flags to maintain community standards.
- **Destination Catalog**: Add new destination listings with attractions, indicative budgets, and duration recommendations.

---

## 🏆 Hackathon Interactive Demonstration Walkthrough (9 Steps)

The application features a built-in **"Hackathon Evaluation Assistant & Quick Role Switcher"** at the top of every screen:

1. **Step 1 (Tourist)**: Search **"Tirupati"** to explore attractions (Venkateswara Temple, Silathoranam, Chandragiri Fort) and indicative budgets.
2. **Step 2 (Tourist)**: Filter and compare local guides specialized in Tirupati.
3. **Step 3 (Tourist)**: Inspect **Venkatesh Rao's** verified profile, experience (12 years), languages, fee inclusions/exclusions, and guest reviews.
4. **Step 4 (Tourist)**: Request a 2-day guided tour with transparent price breakdown and submit request.
5. **Step 5 (Guide)**: Switch to Guide **Venkatesh Rao** via the top demo switcher, open the booking inbox, and click **"Accept Booking"**.
6. **Step 6 (Guide)**: Open the **Itinerary Builder** and customize Day 1 (Tirumala darshan & Annaprasadam) and Day 2 (Chandragiri & Talakona).
7. **Step 7 (Tourist)**: Switch back to Tourist **Rahul Sharma**, view the personalized day-wise itinerary and test the **Interactive Budget Planner**.
8. **Step 8 (Admin)**: Switch to **Admin** to inspect pending guide verification requests (e.g. *Sneha Patel*), review credentials, and approve.
9. **Step 9 (Tourist)**: Transition trip to completed, then open the review modal to rate the guide across behavior, pricing, and overall trip experience!

*Bonus: A "Reset Demo Data" button in the demo bar allows judges to reset the entire database to the initial seed state at any time.*

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 19 with Vite 6 (ultra-fast Hot Module Replacement)
- **Styling**: Tailwind CSS v4 with custom responsive utilities, gradients, and typography
- **Routing**: React Router DOM v7 (SPA with protected role-based views)
- **Icons**: Lucide React
- **Animations & Delight**: Canvas Confetti & subtle CSS keyframe animations
- **Backend & Database**: Supabase (`@supabase/supabase-js`)
  - Includes full `supabase-schema.sql` with PostgreSQL tables, foreign keys, triggers, and Row Level Security (RLS) policies.
  - Zero-friction **Interactive Demo Mode**: Seamlessly falls back to reactive `localStorage` if Supabase keys are not set, ensuring a 100% reliable hackathon presentation.
- **Deployment**: Vercel-ready with single-page app routing redirects configured in `vercel.json`.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Installation
```bash
# Clone the repository
git clone https://github.com/your-username/tourist-guide.git
cd "tourist guidence"

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will start immediately at `http://localhost:3000`.

### Production Build
```bash
# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 🗄️ Supabase Configuration (Optional for Cloud Database)

To connect your live Supabase cloud database:

1. Create a project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase dashboard.
3. Open `supabase-schema.sql` from this repository, paste the contents, and run it. This creates:
   - `profiles`
   - `destinations`
   - `guides`
   - `bookings`
   - `itineraries`
   - `reviews`
   - `messages`
   - Complete Row Level Security (RLS) policies.
4. Copy your project credentials into `.env`:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```
5. Restart your development server (`npm run dev`). The app will detect your keys and connect directly!

---

## 🌐 Deploying to Vercel

1. Push your project code to GitHub:
```bash
git init
git add .
git commit -m "feat: Tourist Guide application prototype"
git branch -M main
git remote add origin https://github.com/your-username/tourist-guide.git
git push -u origin main
```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset: **Vite**.
5. (Optional) Add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` environment variables.
6. Click **Deploy**. Vercel will build and serve your app globally in seconds!

---

## 🛡️ Hackathon Prototype & Security Notice

- **Payment Processing**: For the college hackathon demonstration, the booking process displays realistic, transparent cost estimates without charging real credit cards.
- **Accommodation & Dining**: Hotels and restaurants displayed are curations made by verified local guides. Direct booking is handled with the respective establishments.
- **Privacy**: Contact phone numbers and license documents in demo mode are synthetic and protected.

---

Developed with ❤️ for the College Hackathon.
