# Vidyarthi Sahayyak Samiti - Alumni Management System

A comprehensive alumni management platform for **Vidyarthi Sahayyak Samiti Hostel** that connects students, alumni, and administrators.

**Tagline:** *Building Relations & Connecting People*

> ⚠️ **Project Status:** Under Production Development

---

## 📸 Application Preview

<img width="1913" height="865" alt="Screenshot 2025-12-22 203830" src="https://github.com/user-attachments/assets/ce23d2cc-7ffe-4d3c-90f8-427188597ec5" />


---

## 🏗️ Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js, Tailwind CSS, Vite |
| **Backend** | Node.js, Express.js, Nodemon |
| **Database** | MySQL (XAMPP) |
| **Deployment** | AWS EC2, Nginx (Testing Phase) |

---

## 📂 Project Structure

```
Vss_Alumni_Project/
│
├── Alumni_Project/                # Frontend (React + Tailwind)
│   ├── src/                       # Source code
│   ├── public/                    # Static assets
│   ├── vite.config.js             # Vite configuration
│   └── package.json
│
├── Alumni_Project_Backend/        # Backend (Node.js + Express)
│   ├── Routes/                    # API routes
│   ├── SqlDatabase/               # Database queries
│   ├── utils/                     # Utility functions
│   ├── index.js                   # Server entry
│   └── package.json
│
└── main_db.sql                    # Database schema
```

---

## 🚀 Quick Start Guide

### **Prerequisites**
- Node.js (v16+)
- XAMPP (MySQL)
- Git

---

### **Step 1: Clone Repository**
```bash
git clone <repository-url>
cd Vss_Alumni_Project
```

---

### **Step 2: Start XAMPP**

1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL** services
3. Open phpMyAdmin: `http://localhost/phpmyadmin`
4. Create database: `alumni_db`
5. Import `main_db.sql`

---

### **Step 3: Backend Setup**

```bash
# Navigate to backend
cd Alumni_Project_Backend

# Install dependencies
npm install

# Create .env file
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=alumni_db
PORT=3306

# Start backend server
npm start
```

**Output:**
```
Server running on port 3306
✅ MySQL Connected!
```

---

### **Step 4: Frontend Setup**

```bash
# Open new terminal
cd Alumni_Project

# Install dependencies
npm install

# Start development server
npm run dev
```

**Output:**
```
VITE v5.0.12  ready in 7287 ms
➜  Local:   http://localhost:5173/
```

---

### **Step 5: Access Application**

Open browser: **`http://localhost:5173`**

**Features:**
- 🏠 Home
- 👥 Alumni Directory
- 🖼️ Gallery
- 💼 Jobs Board
- 💬 Forums
- 🌐 My Network
- 🔐 Login/Register

---

## 🔧 Common Issues

### **MySQL Connection Failed**
```bash
# Check XAMPP MySQL is running
# Verify .env credentials
# Restart backend server
```

### **Port Already in Use**
```bash
# Kill process on port 3306
netstat -ano | findstr :3306
taskkill /PID <process_id> /F
```

### **Frontend Can't Reach Backend**
```bash
# Ensure backend is running on port 3306
# Check vite.config.js proxy settings
```

---

## 🚀 Future Enhancements

### **DevOps & Cloud Deployment**
- [ ] Dockerization (Frontend + Backend + MySQL)
- [ ] Kubernetes deployment with Helm charts
- [ ] CI/CD pipeline with GitHub Actions
- [ ] Custom domain name registration
- [ ] SSL/TLS certificate implementation
- [ ] AWS production deployment (EC2 + RDS)
- [ ] Load balancing with AWS ALB
- [ ] CloudFront CDN integration
- [ ] Automated backups and monitoring

---

## 🧪 Testing Status

### **Current Testing Environment**
- ✅ Local development tested
- ✅ AWS EC2 deployment tested with Nginx
- 🔄 Production deployment in progress

### **Nginx Configuration on AWS**
```nginx
# Tested configuration for serving React app
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /var/www/alumni-frontend/dist;
        try_files $uri /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:3306;
    }
}
```

---

## 👥 Project Contributors

This is a **group project** developed by:

| Name | Role |
|------|------|
| **Samarth Funde** | Frontend Developer & Cloud & DevOps | 
| **Dhananjay Nikam** | Backend Developer | 
| **Yagnesh Chaudhari** | Frontend Developer |

---

## 📞 Contact & Support

For queries or contributions:
- Open an issue on GitHub
- Contact: samarthf28@gmail.com

---

## 📄 License

**MIT License** - Free for educational and non-commercial use.
---

**Organization:** Vidyarthi Sahayyak Samiti  
**Last Updated:** December 2025  
**Version:** 1.0.0 (Under Development)
