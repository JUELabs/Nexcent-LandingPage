# My App — Landing Page

A modern, fully responsive React landing page built with Material UI (MUI). It includes dark/light mode, smooth in-page navigation, scroll-triggered animations, and dedicated Login, Register, and Contact pages — all wrapped in a clean, easy-to-customize codebase.

---

## Design Credit

This project was converted from a Figma design into a fully functional React page. The original static design was used as a visual reference; all interactivity, responsiveness, routing, dark/light mode, and animations were implemented independently during development.

- **Original Figma design:** [Minimal Landing Page Design – Website / Home Page Design / Agency Website UI Design](https://www.figma.com/community/file/1222060007934600841/minimal-landing-page-design-website-home-page-design-agency-website-ui-design)
- **Designer:** [Muntasir Billah](https://www.figma.com/files/team/1654536583542382611/resources/community/@itsmuntasirb)

---

## Features

### Design & UX
- **Fully responsive** — adapts to mobile, tablet, and desktop using MUI breakpoints (`xs`, `sm`, `md`, `lg`).
- **Dark / Light mode** — automatically matches the visitor's OS/browser preference on first visit, with a manual toggle (sun/moon icon) that remembers the user's choice via `localStorage`.
- **Smooth scroll navigation** — clicking a nav link (Home, Service, Features, Product, Blog, Contact) smoothly scrolls to that section instead of reloading the page.
- **Scroll-reveal animations** — each section fades and slides into view the first time it enters the viewport, using a lightweight `IntersectionObserver` hook (no external animation library).
- **Dynamic navbar** — transparent/matches the Hero background at the top of the page, then switches to a solid background once the user scrolls past the Hero.
- **Loading screen** — a 2-second spinner splash screen appears on every page load/reload before the site content is revealed.
- **Mobile drawer menu** — on mobile/tablet, navigation collapses into a hamburger icon that opens a slide-in drawer (MUI `Drawer`) with all links and the theme toggle.
- **No horizontal scroll** — layout is built to avoid any accidental horizontal overflow on any screen size.

### Pages & Sections
| Section/Page | Description |
|---|---|
| **Hero** | Full-height intro section with headline, CTA buttons ("Read more" scrolls to Service, "Contact" scrolls to Contact). |
| **Service** | Client logos + "who is this for" cards. |
| **Features** | Feature highlights with stats and supporting images. |
| **Products** | Testimonial-style product showcase with client logos. |
| **Blog** | Blog preview cards — responsive grid (3 columns on desktop, 2-over-1 on tablet, stacked on mobile). |
| **Contact** | Contact form (name, email, subject, message). |
| **Footer** | Company/Support links, social icons, newsletter field. Links route to their matching section (e.g. "Blog", "Product", "Contact us") or to Coming Soon if no matching section exists. |
| **/login** | Standalone login page (email + password) with a link to Register. |
| **/register** | Standalone sign-up page (name, email, password, confirm password) with a link to Login. |
| **/coming-soon** | Placeholder page shown for any button/link that doesn't have a finished destination yet, with a "Back to Home" button. |

### Routing behavior
- The Navbar stays visible on every page (home, login, register, coming soon).
- The Footer and all page sections only appear on the home route (`/`).
- Clicking a section link (e.g. "Blog") while on `/login` or `/coming-soon` will navigate back home **and then** scroll to that section automatically.

---

## Tech Stack

- **React** (Vite)
- **Material UI (MUI)** — components, theming, icons
- **React Router (`react-router-dom`)** — page routing
- Plain CSS (`App.css`) for global resets and overflow control

---

## Project Structure

```
src/
├── assets/                 # Images used across sections
├── component/
│   ├── Navbar.jsx           # Top navigation, theme toggle, mobile drawer
│   ├── Footer.jsx           # Footer with routed links
│   ├── CTAButton.jsx        # Shared button that navigates to /coming-soon
│   ├── LoadingScreen.jsx    # Spinner splash screen
│   └── RevealOnScroll.jsx   # Wrapper for scroll-in animations
├── hooks/
│   └── useScrollReveal.js   # IntersectionObserver hook
├── pages/
│   ├── Hero.jsx
│   ├── Service.jsx
│   ├── Features.jsx
│   ├── Products.jsx
│   ├── Blog.jsx
│   ├── Contact.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   └── ComingSoon.jsx
├── ThemeContext.jsx         # Dark/light mode provider (MUI theme + system detection)
├── App.jsx                  # Routes + section layout
├── App.css                  # Global styles, overflow fix
└── main.jsx                  # Entry point (BrowserRouter + ThemeProvider)
```

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

Make sure these packages are installed (already used throughout the project):
```bash
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled react-router-dom
```

### 2. Run the development server
```bash
npm run dev
```
Open the printed local URL (usually `http://localhost:5173`) in your browser.

### 3. Build for production
```bash
npm run build
```
The optimized output will be in the `dist/` folder.

---

## How to Customize

### Change colors
The primary brand color (`#4CAF4F`) and theme colors live in `ThemeContext.jsx`:
```js
palette: {
  mode,
  primary: { main: '#4CAF4F' },
  background: { default: ..., paper: ... },
  text: { primary: ..., secondary: ... },
}
```
Update these values to rebrand the whole site — all sections read colors from `theme.palette`, so changes apply everywhere automatically.

### Add or edit a section
1. Create a new file in `src/pages/`, e.g. `Testimonials.jsx`.
2. Import and add it inside `HomePage()` in `App.jsx`, wrapped in a `<Box id="testimonials">` and `<RevealOnScroll>` if you want it animated:
   ```jsx
   <Box id="testimonials">
     <RevealOnScroll direction="up">
       <Testimonials />
     </RevealOnScroll>
   </Box>
   ```
3. Add a matching entry to `navLinks` in `Navbar.jsx`:
   ```js
   { text: 'Testimonials', id: 'testimonials' }
   ```

### Make a button go to Coming Soon
Replace MUI's `<Button>` with the shared `<CTAButton>` component:
```jsx
import CTAButton from '../component/CTAButton';
<CTAButton>Learn More</CTAButton>
```

### Change the loading screen duration
In `App.jsx`, adjust the timeout (in milliseconds):
```js
const timer = setTimeout(() => setLoading(false), 2000); // 2000 = 2 seconds
```

### Change scroll-reveal animation direction/speed
Pass props to `<RevealOnScroll>`:
```jsx
<RevealOnScroll direction="left" delay={200} duration={600}>
  <Features />
</RevealOnScroll>
```
Available directions: `up`, `down`, `left`, `right`, `none`.

### Add a new page/route
1. Create the page component in `src/pages/`.
2. Add a `<Route>` in `App.jsx`:
   ```jsx
   <Route path="/your-path" element={<YourPage />} />
   ```
3. Link to it from anywhere using `useNavigate()`:
   ```js
   const navigate = useNavigate();
   navigate('/your-path');
   ```

---

## Notes

- All forms (Login, Register, Contact) are UI-only — connect them to your backend/API of choice to make them functional.
- The site avoids `localStorage`/`sessionStorage` inside MUI **artifacts only** if this project is ever adapted into a Claude.ai artifact; in a normal Vite/React app (like this one), `localStorage` works normally and is used for the dark/light mode preference.