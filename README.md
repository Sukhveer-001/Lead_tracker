# 🎯 Lead Tracker - CRM Dashboard

A modern, responsive Lead Management System built with React and Tailwind CSS. This application helps businesses efficiently track and manage their sales leads with an intuitive interface and seamless user experience.

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-6.x-CA4245?style=flat&logo=react-router&logoColor=white)](https://reactrouter.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📸 Screenshots

### Login Page
<img src="./public/assets/login.png" alt="Login Page" width="800">

*Secure authentication with demo account access for quick testing*

---

### Lead Management Dashboard
<img src="./public/assets/leadtable.png" alt="Lead Dashboard" width="800">

*Comprehensive lead tracking with search, filter, and status management*

---

### Add New Lead Form
<img src="./public/assets/leadform.png" alt="Add Lead Form" width="800">

*Intuitive form to capture all lead information*

---

### Mobile Responsive Design
<img src="./public/assets/mobileleadlist.png" alt="Mobile View" width="300">

*Fully optimized mobile experience with card-based layout*

---

## ✨ Features

### 🔐 Authentication System
- **Secure Login Interface** - Clean, professional login page
- **Mock Authentication** - For demonstration and portfolio purposes
- **Session Persistence** - Uses localStorage to maintain login state
- **Protected Routes** - Automatic redirection for unauthorized access
- **Demo Account** - One-click demo login for recruiters and visitors

### 📊 Complete Lead Management (CRUD)
- ✅ **Create** - Add new leads with comprehensive information form
- ✅ **Read** - View all leads in organized table or card layout
- ✅ **Update** - Modify lead status with intuitive dropdown menu
- ✅ **Delete** - Remove leads with confirmation prompt

### 🔍 Advanced Filtering & Search
- **Real-time Search** - Filter leads by name, phone number, or service
- **Status Filtering** - View leads by status (All, New, Contacted, Interested, Closed)
- **Dynamic Results Count** - Shows filtered results vs total leads
- **Empty States** - User-friendly messages when no results found

### 🎨 Modern UI/UX Design
- **Fully Responsive** - Seamless experience across all devices
  - Desktop: Full-featured table with all columns
  - Tablet: Optimized table layout
  - Mobile: Card-based layout for easy scrolling
- **Blue-themed Interface** - Professional, clean color scheme
- **Smooth Animations** - Hover effects and transitions
- **Intuitive Navigation** - Easy-to-use header with navigation buttons
- **Mobile Menu** - Hamburger menu for small screens
- **Custom Dropdown** - Built from scratch without external dependencies

### 🔄 State Management
- **Context API** - Global state management for Authentication and Lead Data
- **Persistent Storage** - Data saved to localStorage
- **Real-time Updates** - Instant UI updates on data changes
- **Proper State Separation** - Separate contexts for auth and leads

## 🚀 Live Demo

Try the live demo: [Lead Tracker Demo](#) *(Add your deployed link here)*

**Quick Start:**
1. Click **"Try Demo Account"** button on the login page
2. Or enter any email/password to access the dashboard
3. Explore all features without any signup required

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18.x** | Frontend framework |
| **React Router DOM v6** | Client-side routing |
| **Tailwind CSS** | Utility-first styling |
| **Lucide React** | Beautiful icon library |
| **Context API** | State management |
| **localStorage** | Data persistence |
| **Vite** | Fast build tool |

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/lead-tracker.git
cd lead-tracker

# 2. Install dependencies
npm install
# or
yarn install

# 3. Start the development server
npm run dev
# or
yarn dev

# 4. Open your browser
# Navigate to http://localhost:5173
```

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
lead-tracker/
├── public/
│   └── assets/
│       ├── login.png
│       ├── leadtable.png
│       ├── leadform.png
│       └── mobileleadlist.png
├── src/
│   ├── components/
│   │   ├── Login.jsx              # Authentication page
│   │   ├── Header.jsx             # Navigation header with responsive menu
│   │   ├── LeadForm.jsx           # Form to add new leads
│   │   ├── LeadListTable.jsx      # Lead display (table + cards)
│   │   └── StatusDropdown.jsx     # Custom dropdown component
│   ├── contexts/
│   │   ├── AuthContext.jsx        # Authentication state management
│   │   └── LeadContextProvider.jsx # Lead data state management
│   ├── Routes/
│   │   └── PrivateRoute.jsx       # Protected route wrapper
│   ├── App.jsx                    # Main app with routing
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles & Tailwind
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Key Features Implementation

### Authentication Flow
```
┌─────────────┐
│ Login Page  │
└──────┬──────┘
       │
       ├─► Enter credentials or click "Demo Account"
       │
       ├─► Context updates isLoggedIn state
       │
       ├─► Data saved to localStorage
       │
       ├─► Navigate to /leadlist
       │
       └─► Protected routes accessible
```

### Lead Management Flow
```
Add Lead → Form Validation → Context Update → localStorage → UI Refresh
Update Status → Dropdown Change → Context Update → localStorage → UI Refresh
Delete Lead → Confirmation → Filter Array → Context Update → UI Refresh
Search/Filter → Input Change → Filter Logic → Display Filtered Results
```

### Responsive Breakpoints
```
Mobile:  < 768px  - Card layout, hamburger menu
Tablet:  768px+   - Optimized table, collapsible menu
Desktop: 1024px+  - Full table, all features visible
```

## 📱 Responsive Design Features

### Desktop (≥768px)
- ✅ Full data table with all columns
- ✅ Horizontal navigation in header
- ✅ Status dropdowns in table cells
- ✅ Inline action buttons

### Mobile & Tablet (<768px)
- ✅ Card-based layout for leads
- ✅ Hamburger menu navigation
- ✅ Stacked form fields
- ✅ Touch-optimized buttons
- ✅ Full-width dropdowns

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start Vite dev server with hot reload

# Production
npm run build        # Build optimized production bundle
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint for code quality checks
```

## 🌟 Features Showcase

### What Makes This Project Stand Out

1. **No External UI Libraries** - Custom components built from scratch
2. **Production-Ready Code** - Clean, maintainable, well-documented
3. **Modern React Patterns** - Hooks, Context API, functional components
4. **Mobile-First Approach** - Fully responsive on all devices
5. **User-Centric Design** - Intuitive interface, smooth interactions
6. **State Persistence** - Data saved across browser sessions
7. **Protected Routing** - Secure navigation with authentication checks

## 🚀 Deployment

This project can be easily deployed to:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### GitHub Pages
```bash
# Update vite.config.js with base path
# Run build and deploy dist folder
```

## 🌱 Future Enhancements

- [ ] Backend API integration (Node.js/Express)
- [ ] Real authentication with JWT tokens
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Export leads to CSV/Excel
- [ ] Email notifications for lead updates
- [ ] Advanced analytics dashboard
- [ ] Lead assignment to team members
- [ ] Activity timeline for each lead
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Lead scoring system
- [ ] Bulk operations (delete, update)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**SUKHVEER SINGH**

- 🌐 Portfolio: [Portfolio](https://sukhveer-001.github.io/Portfolio/)
- 💼 LinkedIn: [Sukhveer Singh](https://www.linkedin.com/in/sukhveer47)
- 🐙 GitHub: [@Sukhveer-001](https://github.com/Sukhveer-001)
- 📧 Email: sukhveer.developer@gmail.com

## 🙏 Acknowledgments

- Design inspiration from modern CRM platforms like Salesforce and HubSpot
- Icons by [Lucide Icons](https://lucide.dev/)
- Built with [Vite](https://vitejs.dev/) for lightning-fast development
- Styled with [Tailwind CSS](https://tailwindcss.com/) for modern UI
- Routing powered by [React Router](https://reactrouter.com/)

## 📊 Project Stats

- **Lines of Code**: ~2000+
- **Components**: 6 reusable components
- **Contexts**: 2 (Authentication, Lead Data)
- **Routes**: 4 (Login, Lead List, Add Lead, Dashboard)
- **Responsive Breakpoints**: 3 (Mobile, Tablet, Desktop)

---

<div align="center">

### ⭐ Star this repository if you found it helpful!

**Made with ❤️ and React**

[Report Bug](https://github.com/yourusername/lead-tracker/issues) · [Request Feature](https://github.com/yourusername/lead-tracker/issues)

</div>