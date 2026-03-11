# Smart Waste Segregation Monitoring System for College Campuses

A simple, clean frontend web application for monitoring and managing waste segregation on a college campus.

## Features
- **Login System**: Secured access for Admin and Staff roles.
- **Waste Data Entry**: Easy form to record waste collection from various bins.
- **Real-time Dashboard**: Visual representation of waste distribution using Chart.js.
- **Capacity Alerts**: Automatic alerts when a bin exceeds its predefined capacity.
- **Data Persistence**: Uses browser `localStorage` to keep data between sessions.

## Tech Stack
- **HTML5**: Structure
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: Application logic and data management
- **Chart.js**: Data visualization

## Project Structure
```
project-root
│
├── index.html       # Login Page
├── dashboard.html   # Main Dashboard
│
├── css
│   └── style.css    # Global Styles
│
├── js
│   ├── script.js    # Shared Data & Auth Logic
│   ├── login.js     # Login Logic
│   └── dashboard.js # Dashboard & Charts Logic
│
└── README.md
```

## How to Run
Simply open `index.html` in any modern web browser. No server or build step required!

## Demo Credentials
- **Admin**: `admin` / `password123`
- **Staff**: `staff` / `password123`
