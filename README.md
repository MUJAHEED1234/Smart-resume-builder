# 🚀 Smart Resume Builder with Job Matching

A full-stack web application for building ATS-friendly resumes, getting AI-powered suggestions, matching against job descriptions, and exporting in PDF/DOCX.

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS 3
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT (jsonwebtoken + bcryptjs)
- **PDF Export**: jsPDF + html2canvas
- **DOCX Export**: docx npm package
- **AI/NLP**: Built-in rule-based engine (no API keys needed)

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017

### 1. Start the Backend
```bash
cd server
npm install
npm start
```
Server runs on http://localhost:5000

### 2. Seed Sample Data (optional)
```bash
cd server
npm run seed
```
Creates a demo user: `alex@example.com` / `password123`

### 3. Start the Frontend
```bash
cd client
npm install
npm run dev
```
App runs on http://localhost:5173

## Features

- ✅ User authentication (Login/Signup)
- ✅ Dynamic resume form with add/remove sections
- ✅ 3 professional templates (Minimal, Modern, Corporate)
- ✅ Live preview while editing
- ✅ Auto-save (debounced)
- ✅ ATS score indicator
- ✅ AI-powered bullet point suggestions
- ✅ Job description matching with score
- ✅ Skill gap analysis with learning roadmap
- ✅ PDF & DOCX export
- ✅ Dark/Light mode
- ✅ Responsive design
- ✅ Multiple resumes per user

## Demo Credentials
- Email: `alex@example.com`
- Password: `password123`
