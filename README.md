# Stasis Artis 🚀
### AI-Powered Interactive Programming Quiz Platform

Stasis Artis is a modern, full-stack web application that uses artificial intelligence to generate unique, high-quality programming challenges. Built for developers, by developers, it features a sleek futuristic design and a robust backend to track your journey from a coding novice to a master.

---

## 🌟 Key Features

-   **🧠 AI Question Generation**: Integrated with **Groq SDK (Llama 3.1)** to generate completely unique MCQs in real-time. No more repetitive questions!
-   **🛡️ Progressive Difficulty**: Master the **Easy** level (7/10 score) to unlock **Medium** challenges.
-   **📊 Admin Analytics**: A dedicated dashboard for administrators to monitor user growth, domain popularity, and average scores.
-   **🔒 Secure Authentication**: Full JWT-based authentication system with encrypted passwords.
-   **🎨 Premium UI/UX**: Built with **React** and **Framer Motion**, featuring a "Neural" dark-mode aesthetic with glassmorphism and smooth animations.
-   **💾 Zero-Configuration Database**: Uses **SQLite** for instant local setup without needing a heavy database server.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide Icons |
| **Backend** | Node.js, Express, TypeScript, JWT, BcryptJS |
| **AI Engine** | Groq API (Llama 3.1-8b-instant model) |
| **Database** | SQLite (via `sqlite3` and `sqlite` wrapper) |

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- A **Groq API Key** (Get one for free at [console.groq.com](https://console.groq.com/keys))

### 2. Environment Setup
Create a file named `.env` inside the `backend` folder and add the following:
```env
PORT=5000
JWT_SECRET=your_super_secret_key
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Running Locally
You will need two terminals running simultaneously:

**Terminal 1 (Backend):**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm install
npm run dev
```

The application will be available at **[http://localhost:5173](http://localhost:5173)**.

---

## 🔑 Accessing the Admin Dashboard
To view the platform analytics:
1.  **Signup** with the email: `admin@admin.com`
2.  The system will automatically recognize you as an administrator.
3.  A purple **"Admin Dashboard"** button will appear on your main progress sidebar.

---

## 📁 Project Structure

```text
AI_quiz/
├── backend/            # Express AI server & SQLite logic
│   ├── src/            # TypeScript source code
│   └── data/           # Local SQLite database file
├── frontend/           # React + Tailwind frontend
│   ├── src/            # Components, Pages, and Context
│   └── public/         # Branded assets & icons
└── database/           # SQL Reference scripts
```

---

## 📝 License
This project is for educational and personal use. Feel free to fork and build upon it!

**Stasis Artis — Mastering Code Through Intelligence.**
