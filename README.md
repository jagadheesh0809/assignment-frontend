# 🎓 Online Assignment System

A full-stack assignment management platform with a **React frontend** and **Spring Boot + MySQL backend**.

## 🚀 Local Run

### Terminal 1 — React Frontend
```bash
cd /Users/jagadheeshpolisetty/assignment-system
npm start
```

### Terminal 2 — Spring Boot Backend
```bash
cd /Users/jagadheeshpolisetty/assignment-system/spring-backend
./mvnw spring-boot:run
```

Local URLs:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5002`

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

These are seeded automatically by the Spring backend:

- Teacher: `t2024` / `teach123`
- Student: `2400031448` / `123456`

---

## 🔧 Backend Env Vars

Set these on your deployment platform for `spring-backend`:

```bash
PORT=5002
SPRING_DATASOURCE_URL=jdbc:mysql://<host>:3306/assignment_db?createDatabaseIfNotExist=true
SPRING_DATASOURCE_USERNAME=<mysql-user>
SPRING_DATASOURCE_PASSWORD=<mysql-password>
APP_JWT_SECRET=<strong-random-secret>
APP_UPLOAD_DIR=uploads
APP_CORS_ALLOWED_ORIGINS=https://<your-frontend-domain>
```

Notes:
- `PORT` should usually be left to the hosting platform.
- `APP_CORS_ALLOWED_ORIGINS` can be a comma-separated list for multiple frontend domains.
- Uploads are stored on the backend filesystem unless you later move them to cloud storage.

## 🌐 Frontend Env Vars

Set this for the React frontend:

```bash
REACT_APP_API_BASE=https://<your-backend-domain>
```

## 🚢 Fastest Deployment Path

The quickest split for this repo is:

1. Deploy `spring-backend/` to a Java-friendly host like Render or Railway.
2. Attach a hosted MySQL database.
3. Set the backend env vars above.
4. Deploy the React app separately to Vercel.
5. Set `REACT_APP_API_BASE` in the frontend deployment to your backend URL.

## 🔧 Rebuild Spring Boot

```bash
cd spring-backend
./mvnw clean package -DskipTests
```

---

## 📁 File Uploads

Submitted PDFs are stored at: `spring-backend/uploads/`  
Accessible at: `http://localhost:5002/uploads/<filename>`
