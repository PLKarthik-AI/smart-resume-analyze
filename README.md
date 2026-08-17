# Smart Resume Builder

A student-friendly web application for creating professional resumes with multiple attractive templates, live preview, PDF export, and ATS checking.

## Features
- Personal information, education, skills, projects, certificates, experience, and achievements
- 15 resume templates
- Live preview
- PDF download
- Rule-based ATS checker
- Resume improvement suggestions
- Local browser storage so the builder works without MongoDB
- Express backend with optional MongoDB support

## Project Structure
```
smart-resume-builder-final/
├── client/              # React + Vite frontend
├── server/              # Express backend
├── package.json         # Root scripts
├── START-WINDOWS.bat    # One-click Windows setup/start
└── README.md
```

## Run in Antigravity / VS Code
Open the **root folder** (the folder containing `client`, `server`, and `package.json`). Do not open only `client` or only `server`.

### Windows
Double-click `START-WINDOWS.bat`, or run:
```bash
npm install
npm run install:all
npm run dev
```

### Manual terminals
Terminal 1:
```bash
cd server
npm install
npm run dev
```

Terminal 2:
```bash
cd client
npm install
npm run dev
```

Frontend: http://localhost:5173
Backend health check: http://localhost:5000/api/health

## MongoDB
MongoDB is optional for the main resume builder. To enable database-backed API features, copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and `JWT_SECRET`.
