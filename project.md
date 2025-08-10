# White Collar – Projects Tab Specification

## Purpose
The **Projects Tab** provides a detailed overview of ongoing projects, their completion progress, the team working on them, and financial transactions related to each project.
It also includes a UI-only **Assign Task** feature for Project Managers.

This document specifies **frontend-only implementation** for the MVP.
All data will come from `projectdata.json` and no backend/AI integrations will be implemented yet.

---

## Page Structure

### 1. Header & Controls
- **Title:** "Projects"
- **Filter Dropdown:** Filter projects by status:
  - All
  - Active
  - Completed
  - On Hold
- **Sort Dropdown:** Sort by:
  - Completion (descending)
  - Due Date (soonest first)

---

### 2. Project List
Each project will be displayed as a **Project Card** with:

#### a. Project Header
- **Project Name** (bold, large font)
- **Status Tag** (Active, On Hold, Completed)
- **Completion Percentage** (numeric value + progress bar)
- **Start Date** & **Due Date** (formatted as `MMM DD, YYYY`)

#### b. Project Description
- Short text summary of the project’s purpose.

#### c. Team Members
- List of team members with:
  - **Avatar or initials**
  - **Name**
  - **Role**
- Highlight the **Project Manager** with a special badge.
- If the current logged-in role is **Project Manager** for that project, show an **"Assign Task" button** next to their name.

#### d. Recent Transactions
- Show last 3 transactions in a table-like format:
  - Date (formatted)
  - Type (Payment Received, Expense, Purchase)
  - Amount (positive = green, negative = red)
  - Short description
- Include "View All" link (non-functional for preview).

---

### 3. Assign Task Modal
**Trigger:** "Assign Task" button next to Project Manager name.

**Modal Fields:**
- Task Title (text input)
- Description (textarea)
- Deadline (date picker)
- Assign To (dropdown of team members)

**Functionality in Preview:**
- Modal opens & closes
- Data is not saved — this is UI-only.

---

## Component Breakdown

### **ProjectsPage.jsx**
- Loads `projects[]` from `projectdata.json`.
- Applies filter and sort before rendering.
- Maps each project to a `<ProjectCard />`.

### **ProjectCard.jsx**
- Displays:
  - Header (name, status, dates)
  - Description
  - `<ProgressBar />`
  - Team list with optional "Assign Task" button
  - `<TransactionsTable />`

### **ProgressBar.jsx**
- Accepts `completion` (0–100).
- Uses Tailwind `bg-green-500` for filled portion.

### **TransactionsTable.jsx**
- Accepts `transactions[]` (last 3 entries).
- Formats amounts with color coding.

### **AssignTaskModal.jsx**
- Accepts `team[]` for dropdown.
- Handles open/close state.

---

## Mock Data Structure
Stored in `/src/data/projectdata.json`:
```json
{
  "projects": [
    {
      "id": 501,
      "name": "Project Atlas",
      "description": "Next-gen analytics dashboard for client Alpha Corp.",
      "status": "Active",
      "completion": 65,
      "startDate": "2025-06-01",
      "dueDate": "2025-09-15",
      "team": [
        { "id": 1, "name": "Samantha Lee", "role": "Project Manager" },
        { "id": 2, "name": "Daniel Kim", "role": "Frontend Developer" },
        { "id": 3, "name": "Priya Patel", "role": "UI/UX Designer" }
      ],
      "transactions": [
        {
          "id": 9001,
          "date": "2025-08-01",
          "type": "Payment Received",
          "amount": 5000,
          "description": "Milestone 2 payment from Alpha Corp."
        },
        {
          "id": 9002,
          "date": "2025-08-03",
          "type": "Expense",
          "amount": -1200,
          "description": "Design assets purchase"
        },
        {
          "id": 9003,
          "date": "2025-08-05",
          "type": "Expense",
          "amount": -350,
          "description": "Cloud hosting fees"
        }
      ]
    },
    {
      "id": 502,
      "name": "Project Orion",
      "description": "AI-powered chatbot integration for Beta Systems.",
      "status": "On Hold",
      "completion": 40,
      "startDate": "2025-05-15",
      "dueDate": "2025-12-20",
      "team": [
        { "id": 4, "name": "Alex Johnson", "role": "Project Manager" },
        { "id": 5, "name": "Maria Lopez", "role": "Backend Developer" },
        { "id": 6, "name": "John Smith", "role": "Data Scientist" }
      ],
      "transactions": [
        {
          "id": 9004,
          "date": "2025-07-15",
          "type": "Payment Received",
          "amount": 3000,
          "description": "Initial payment from Beta Systems."
        },
        {
          "id": 9005,
          "date": "2025-07-20",
          "type": "Expense",
          "amount": -800,
          "description": "Server setup and initial configuration"
        }
      ]
    }
  ]
}
