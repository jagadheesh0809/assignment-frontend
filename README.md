# 🎓 Online Assignment System

A full-stack assignment management platform with **React frontend** + **Spring Boot backend**.

## ✅ Project Status

| Component | Status | URL |
|-----------|--------|-----|
| React Frontend | ✅ Running | http://localhost:3000 |
| Spring Boot Backend | 🚀 Start manually | http://localhost:5001 |
| H2 Database | Auto-starts with backend | file-based (no setup) |

---

## 🚀 How to Run

### Terminal 1 — React Frontend
```bash
cd /Users/jagadheeshpolisetty/assignment-system
npm start
```
> Frontend opens at **http://localhost:3000**

### Terminal 2 — Spring Boot Backend
```bash
cd /Users/jagadheeshpolisetty/assignment-system
./start-backend.sh
```
> Backend API runs at **http://localhost:5001**

---

## 🏗️ Architecture

```
assignment-system/
├── src/                         # React Frontend (CRA)
│   ├── pages/
│   │   ├── Login.jsx            # Login + Register (student/teacher)
│   │   ├── StudentDashboard.jsx # View assignments, submit PDFs, see grades
│   │   ├── TeacherDashboard.jsx # Create assignments, view stats & chart
│   │   └── GradeAssignment.jsx  # Grade individual submissions
│   └── App.js                   # Routing
│
├── spring-backend/              # Spring Boot Backend (Java 17)
│   ├── src/main/java/.../
│   │   ├── controller/
│   │   │   ├── AuthController.java       # /api/auth/*
│   │   │   └── AssignmentController.java # /api/assignments/*
│   │   ├── model/
│   │   │   ├── User.java         # Student + Teacher entity
│   │   │   ├── Assignment.java   # Assignment entity
│   │   │   └── Submission.java   # Submission + grade entity
│   │   ├── repository/           # Spring Data JPA repos
│   │   ├── config/
│   │   │   ├── AuthInterceptor.java  # JWT token validation
│   │   │   └── WebConfig.java        # CORS + interceptor + file serving
│   │   └── util/JwtUtil.java         # JWT generate/verify
│   └── target/
│       └── demo-0.0.1-SNAPSHOT.jar   # ✅ Pre-built JAR (ready to run)
│
└── start-backend.sh             # 🚀 One-click backend starter
```

---

## 📡 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/student-register` | Register a student |
| POST | `/student-login` | Login as student |
| POST | `/teacher-register` | Register a teacher |
| POST | `/teacher-login` | Login as teacher |

### Assignments (`/api/assignments`) — requires JWT
| Method | Endpoint | Role | Description |
|--------|----------|------|-------------|
| GET | `/` | Any | Get all assignments |
| GET | `/:id` | Any | Get one assignment |
| POST | `/` | Teacher | Create assignment |
| POST | `/:id/submit` | Student | Upload PDF submission |
| GET | `/:id/submissions` | Any | Get submissions |
| POST | `/submissions/:subId/grade` | Teacher | Grade a submission |

---

## 👤 Demo Accounts

Register new accounts via the Login page (click **Register**).

### Example Teacher
- **Teacher ID:** `t001`
- **Name:** `Dr. Smith`
- **Subject:** `Computer Science`
- **Password:** `pass123`

### Example Student
- **Student ID:** `s001`
- **Name:** `John Doe`
- **Password:** `pass123`

---

## 🔧 Rebuild Spring Boot (if needed)

Only required if you change Java source files:

```bash
cd spring-backend
export JAVA_HOME="/opt/homebrew/opt/openjdk@17"
export PATH="$JAVA_HOME/bin:$PATH"
MAVEN_USER_HOME="$(pwd)/.maven-home" \
  ./mvnw -Dmaven.repo.local="$(pwd)/.maven-home/repository" \
  clean package -DskipTests
```

---

## 🗄️ Database

- **Type:** H2 (embedded, file-based — no external DB needed)
- **Location:** `spring-backend/data/assignmentdb.mv.db`
- **Console:** http://localhost:5001/h2-console (when backend is running)
  - JDBC URL: `jdbc:h2:file:./data/assignmentdb`
  - Username: `sa` | Password: `password`

---

## 📁 File Uploads

Submitted PDFs are stored at: `spring-backend/uploads/`  
Accessible at: `http://localhost:5001/uploads/<filename>`
