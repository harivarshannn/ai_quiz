# AI Quiz Platform -- Development TODO (UPDATED)

## Project Goal

Create an AI-powered quiz system for programming domains: HTML, CSS,
JavaScript, Java, and C++.

Features: - AI-generated questions using Groq API - 10 questions per
quiz - Questions should NOT repeat for the same user - Difficulty
progression (Easy → Medium) - Course recommendation after Medium level -
User authentication system - Admin dashboard for monitoring

------------------------------------------------------------------------

# 1. Project Setup

-   [x] Initialize Git repository
-   [x] Create project structure
-   [x] Setup environment variables
-   [x] Store Groq API key securely

------------------------------------------------------------------------

# 2. Tech Stack

-   [x] Backend - Node.js (Express + TypeScript)
-   [x] Frontend - React + Vite + Tailwind CSS
-   [x] Database - PostgreSQL
-   [x] AI - Groq API (Llama 3.1)

------------------------------------------------------------------------

# 3. Database Design

-   [x] Users Table
-   [x] Questions Table
-   [x] User_Questions Table (prevents repetition)
-   [x] Quiz_Results Table

------------------------------------------------------------------------

# 4. Groq AI Question Generator

Tasks

-   [x] Connect Groq API
-   [x] Create prompt template
-   [x] Generate programming questions
-   [x] Store AI questions in database

------------------------------------------------------------------------

# 5. Prevent Question Repetition

Logic

-   [x] Track questions per user
-   [x] Filter duplicates
-   [x] Maintain question history

------------------------------------------------------------------------

# 6. Quiz Engine

Tasks

-   [x] Quiz session API
-   [x] Question fetch API
-   [x] Score calculation
-   [x] Quiz completion logic

------------------------------------------------------------------------

# 7. Difficulty Progression

Easy Level

-   [x] Easy level quiz
-   [x] Score validation
-   [x] Level unlock system (Unlock Medium if score >= 7)

Medium Level

-   [x] Medium quiz system
-   [x] Score validation

------------------------------------------------------------------------

# 8. Course Recommendation

-   [x] Recommendation logic (UI indicators)
-   [ ] Resource links (Future expansion)

------------------------------------------------------------------------

# 9. Authentication System

Tasks

-   [x] Signup page
-   [x] Login page
-   [x] Password hashing
-   [x] JWT authentication
-   [x] Protected routes

------------------------------------------------------------------------

# 10. User Dashboard

Tasks

-   [x] Dashboard UI
-   [x] User stats API

------------------------------------------------------------------------

# 11. Admin Dashboard

Tasks

-   [x] Admin authentication (Basic check: admin@admin.com)
-   [x] Role based access
-   [x] Analytics graphs (Visualized stats)

------------------------------------------------------------------------

# 12. Advanced Features

-   [ ] Adaptive Difficulty AI adjusts difficulty based on performance (Partial: Easy -> Medium transition implemented)
-   [x] Leaderboard - Top users ranking
-   [x] Anti Cheat - Prevent multiple attempts (Added tab visibility tracker)
-   [x] AI Explanation - Explain answers using LLM (Added Groq LLM logic analysis)

------------------------------------------------------------------------

# 13. Deployment

-   [ ] Deploy backend (Render / Railway)
-   [ ] Deploy frontend (Vercel)
-   [ ] Setup production database
-   [ ] Secure environment variables
