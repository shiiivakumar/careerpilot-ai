# 🚀 CareerPilot AI – Smart Career Development Assistant

**CareerPilot AI** is a premium, AI-powered career assistant platform designed to help students, freshers, and professionals dramatically improve their employability. It goes beyond simple resume analysis by acting as a comprehensive AI Career Coach, ATS Optimizer, and Personalized Roadmap Generator.

## 🏆 Hackathon Project Profile
- **Vertical**: Career Development / EdTech
- **Target Audience**: Students, Job Seekers, Early Career Professionals
- **Core Focus**: Actionable insights, real-world employability, and Google ecosystem integration.

## ✨ Core Features
1. **Advanced Document Parsing**: Drag-and-drop resume upload supporting PDF, DOCX, and TXT with pure client-side text extraction for ultimate privacy and speed.
2. **Deep ATS Optimization**: Analyzes resume formatting, keyword density, and structure against target job roles.
3. **Comprehensive Skill Gap Analysis**: Evaluates both technical and soft skills, providing a clear visual gap matrix.
4. **Google Certifications Engine**: Intelligently recommends high-impact Google and Coursera certifications tailored to the missing skills.
5. **AI Summary Optimizer**: Automatically rewrites your professional summary for maximum recruiter impact.
6. **Dynamic Career Roadmaps**: Generates a step-by-step learning path with 1-click "Add to Google Calendar" integration.
7. **Interview Prep**: Generates highly targeted behavioral and technical interview questions.

## 🛠 Tech Stack
- **Frontend**: React (Vite), JavaScript
- **Styling**: Vanilla CSS with a Custom Design System (CSS Variables, Glassmorphism)
- **Document Parsing**: `pdfjs-dist` (PDF), `mammoth` (DOCX), standard FileReader (TXT)
- **Icons**: `lucide-react`

## 🔗 Google Integrations
This project heavily leverages the Google ecosystem:
- **Google Calendar API Integration**: 1-click generation of calendar events for learning roadmap milestones.
- **Google Docs Synergy**: Architecture designed for direct export of the analysis report into Google Docs.
- **Google Certifications Engine**: Curated recommendations directly pointing to Google Cloud and Google Career certificates.
- **Google Antigravity Environment**: Built and deployed leveraging advanced AI environments.

## 🚀 Setup Instructions
1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the local development server
4. Open `http://localhost:5173` in your browser.

## 📸 Screenshots
*(Include screenshots of the beautiful Dashboard, Upload Wizard, and Certification Engine here)*

## 💡 Assumptions
- The AI analysis is currently simulated on the frontend to showcase the UI/UX flows and real-time processing speeds without requiring backend API keys for judges.
- Real text is successfully extracted from uploaded files and forms the basis of the simulated AI response logic.
