# ExpenseTracker — Offline-First Finance

An offline-first personal finance web application designed to help you track income, expenses, and budgets with seamless cloud synchronization.

## Features

* **Offline-First Experience**: Log and manage transactions anytime with automatic cloud sync when back online.
* **Income, Expense & Budget Tracking**: Organize your personal finances and stay on top of spending goals.
* **Interactive Analytics**: Visualize financial trends and breakdowns using responsive charts powered by Recharts.
* **Secure Cloud Sync**: User-scoped authentication and data persistence backed by Firebase Authentication and Cloud Firestore.
* **Modern, Responsive UI**: Built with React 19, Tailwind CSS v4, and Lucide icons with a sleek dark-themed interface.

## Tech Stack

* **Frontend**: [React 19](https://react.dev/), [Vite 6](https://vite.dev/), [React Router v7](https://reactrouter.com/)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`), [Lucide React](https://lucide.dev/)
* **Data Visualization**: [Recharts](https://recharts.org/)
* **Backend & Hosting**: [Firebase v11](https://firebase.google.com/) (Authentication, Cloud Firestore, Firebase Hosting)

## Prerequisites

* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* `npm` (comes with Node.js)
* A [Firebase](https://console.firebase.google.com/) project with **Authentication** and **Cloud Firestore** enabled
* [Firebase CLI](https://firebase.google.com/docs/cli) (optional, required for deployment):

```bash
npm install -g firebase-tools
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd expense-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and add your Firebase project credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> **Note:** Never commit your `.env` file to version control. It is already excluded in `.gitignore`.

### 4. Start the development server

```bash
npm run dev
```

Open <http://localhost:5173> in your browser to view the app.

## Available Scripts

| Command | Description |
| ----- | ----- |
| `npm run dev` | Starts the local Vite development server. |
| `npm run build` | Builds the production bundle into the `dist/` directory. |
| `npm run preview` | Previews the production build locally. |
| `npm run deploy` | Builds the app and deploys it to Firebase Hosting. |
| `npm run deploy:only` | Deploys the existing `dist/` build to Firebase Hosting without rebuilding. |

## Firebase Setup & Security Rules

This project includes Firestore security rules (`firestore.rules`) and Hosting configuration (`firebase.json`).

### Firestore Security Rules

Data access is strictly scoped to the authenticated user:

* `users/{userId}`: Users can only read and write their own profile document.
* `transactions/{docId}`: Users can only read, create, update, and delete transactions where `uid` matches their authenticated user ID.

To deploy your Firestore rules:

```bash
firebase deploy --only firestore:rules
```

### Deployment

Log in to the Firebase CLI and ensure your project is linked in `.firebaserc`, then run:

```bash
firebase login
npm run deploy
```

## Debugging

A Puppeteer utility script (`debug.js`) is included to capture browser console logs, runtime errors, failed network requests, and a screenshot (`screenshot.png`) against the local dev server:

```bash
node debug.js
```

## Project Structure

```text
expense-tracker/
├── src/                # Application source code
├── index.html          # HTML entry point
├── firebase.json       # Firebase Hosting & Firestore config
├── firestore.rules     # Cloud Firestore security rules
├── debug.js            # Puppeteer browser debugging script
├── package.json        # Dependencies and scripts
├── .env                # Local environment variables (gitignored)
└── .gitignore          # Git ignore rules
```