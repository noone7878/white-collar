# White Collar - Frontend Preview

A smart workplace assistant designed to give professionals an AI-powered daily briefing, task overview, and simplified meeting scheduling – all from one clean dashboard.

## Overview

This is a **frontend-only preview** built to showcase the White Collar concept. All data is loaded from mock JSON files, and no backend or AI integration is included at this stage.

## Features

### ✅ Implemented Features

- **Role Selection Screen** - Choose between Employer, Manager, or Employee roles
- **Dashboard View** - Complete overview with:
  - Important Updates
  - Recent Project Status (with progress bars)
  - Pending Approvals (interactive approval/reschedule)
  - Today's Calendar
- **Calendar Page** - Daily and weekly views with event management
- **One-Click Scheduling Modal** - Interactive approval simulation
- **Responsive Design** - Works on desktop and mobile
- **Mock Data Integration** - All content loaded from `src/data/mock.json`

## Tech Stack

- **React 18** - Frontend framework
- **Tailwind CSS** - Styling and responsive design
- **React Router Dom** - Navigation between pages
- **React Icons** - Beautiful icons throughout the app
- **Day.js** - Date/time formatting and manipulation
- **Create React App** - Development environment

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser to `http://localhost:3000`

## Usage

1. **Select Your Role** - Choose from Employer, Manager, or Employee on the landing screen
2. **Explore the Dashboard** - View all sections including updates, projects, approvals, and calendar
3. **Try Approvals** - Click "Approve" or "Suggest New Time" on any pending approval
4. **Navigate to Calendar** - Use the calendar icon in the header or sidebar link
5. **Switch Views** - Toggle between daily and weekly calendar views

## Project Structure

```
src/
├── components/
│   └── SchedulingModal.js    # Modal for handling approvals
├── data/
│   └── mock.json            # All mock data for the app
├── pages/
│   ├── RoleSelection.js     # Landing page with role selection
│   ├── Dashboard.js         # Main dashboard view
│   └── Calendar.js          # Calendar page with events
├── utils/
│   └── helpers.js           # Date formatting and data utilities
├── App.js                   # Main app component with routing
├── App.css                  # Global styles and Tailwind imports
└── index.js                 # React app entry point
```

## Mock Data Structure

The app uses mock data from `src/data/mock.json` with the following structure:

- `user` - User profile information
- `importantUpdates` - Latest news and alerts
- `recentProjects` - Project status with progress tracking
- `pendingApprovals` - Items requiring approval or scheduling
- `calendar` - Calendar events with time, location, and duration

## Customization

### Adding New Mock Data

Edit `src/data/mock.json` to add new:
- Updates
- Projects
- Approval requests
- Calendar events

### Styling Changes

The app uses Tailwind CSS. Modify classes in components or add custom styles to `src/App.css`.

### Adding New Features

1. Create new components in `src/components/`
2. Add new pages in `src/pages/`
3. Update routing in `src/App.js`
4. Add new mock data as needed

## Future Enhancements

This frontend preview is designed to be extended with:

- Backend API integration
- Real user authentication
- AI-powered briefings and insights
- Real-time notifications
- Integration with calendar systems (Google Calendar, Outlook)
- Team collaboration features
- Mobile app version

## Available Scripts

- `npm start` - Run development server
- `npm build` - Create production build
- `npm test` - Run tests
- `npm eject` - Eject from Create React App (one-way operation)

## Browser Support

This app works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## License

This is a preview/demo application. All rights reserved.
