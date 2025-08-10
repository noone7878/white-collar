# White Collar – Frontend Preview Plan (MVP Stage 1)

## Project Overview
**White Collar** is a smart workplace assistant designed to give professionals an AI-powered daily briefing, task overview, and simplified meeting scheduling – all from one clean dashboard.

This document outlines the **frontend-only** preview for the MVP.
No backend or AI integration will be built at this stage — data will come entirely from `mock.json`.

---

## Goals for the Frontend Preview
- Create a **static, interactive UI** that feels like a working app.
- Use **mock data** from `mock.json` to populate all screens.
- Showcase **core features** so stakeholders can visualize the product before backend and AI integration.

---

## Tech Stack
- **React** (or Next.js if routing is needed)
- **Tailwind CSS** for styling
- **React Icons** (for icons & visual cues)
- **Day.js** (for date/time formatting)
- **mock.json** for all data

---

## Features for the Preview

### 1. Role Selection Screen
**Purpose:** Let users choose their role so dashboard content can adapt.

**UI Elements:**
- App title + brief tagline: "Your AI Workplace Companion"
- Role selection cards:
  - Employer
  - Manager
  - Employee
- Each card clickable → takes user to the dashboard (filtering data by role is optional for preview).

---

### 2. Dashboard View
**Purpose:** Give the user an at-a-glance view of what matters today.

**Sections:**
1. **Header**
   - User name ("Alex Johnson" from mock data)
   - Role (from mock data)
   - Today’s date

2. **Important Updates**
   - List of latest news, alerts, or approvals required.
   - From `mock.json` → `importantUpdates[]`
   - Card format:
     - Title
     - Description
     - Time (formatted)

3. **Recent Project Status**
   - From `mock.json` → `recentProjects[]`
   - Show project name, progress bar, last updated time.
   - Clicking project could open a detail modal (optional for preview).

4. **Pending Approvals**
   - From `mock.json` → `pendingApprovals[]`
   - Show request type, description, and proposed time.
   - Include "Approve" and "Suggest New Time" buttons (non-functional for preview).

5. **Today’s Calendar**
   - From `mock.json` → `calendar[]`
   - Timeline or list of events with:
     - Time
     - Title
     - Duration
     - Location

---

### 3. Calendar Page (Optional)
**Purpose:** Separate page showing all upcoming events.

- Weekly & daily view toggle
- Events loaded from `calendar[]` in mock data

---

### 4. One-Click Scheduling Modal
**Purpose:** Simulate the quick meeting approval feature.

- Triggered from “Pending Approvals”
- Shows current proposal and alternative suggestion input
- No real scheduling logic — just UI simulation

---

## Data Source
All data is stored in `/src/data/mock.json`.
Example structure:
```json
{
  "user": {
    "id": 1,
    "name": "Alex Johnson",
    "role": "Manager"
  },
  "importantUpdates": [
    {
      "id": 101,
      "title": "Client Approval Received",
      "description": "Client X approved design changes for Project Orion.",
      "timestamp": "2025-08-08T09:15:00"
    }
  ],
  "recentProjects": [
    {
      "id": 201,
      "name": "Project Orion",
      "progress": 72,
      "lastUpdated": "2025-08-07T18:30:00"
    }
  ],
  "pendingApprovals": [
    {
      "id": 301,
      "requestType": "Meeting Change",
      "description": "Design review moved to 4 PM. Approve?",
      "proposedTime": "2025-08-08T16:00:00"
    }
  ],
  "calendar": [
    {
      "id": 401,
      "title": "Team Standup",
      "time": "2025-08-08T09:30:00",
      "duration": "30m",
      "location": "Zoom"
    }
  ]
}
