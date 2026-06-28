# Student Management System

A full-stack Student Management System built using **Spring Boot**, **PostgreSQL**, **HTML**, **CSS**, and **JavaScript**. This application allows users to perform CRUD (Create, Read, Update, Delete) operations on student records through a simple web interface.

---

## 🚀 Features

- Add a new student
- View all students
- Update student details
- Delete a student
- REST API using Spring Boot
- PostgreSQL database integration
- Responsive frontend using HTML, CSS, and JavaScript
- CORS enabled for frontend-backend communication

---

## 🛠️ Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Maven
- PostgreSQL

### Frontend
- HTML5
- CSS3
- JavaScript

### Tools
- VS Code
- Eclipse (Backend Development)
- Git
- GitHub
- Postman

---

## 📁 Project Structure

```
StudentManagementSystem
│
├── backend
│   ├── src
│   ├── pom.xml
│   ├── mvnw
│   └── ...
│
└── frontend
    ├── index.html
    ├── style.css
    └── script.js
```

---

## ⚙️ Prerequisites

- Java 17 or above
- Maven
- PostgreSQL
- Git

---

## 🗄️ Database Configuration

Update the `application.properties` file with your PostgreSQL configuration.

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/studentdb
spring.datasource.username=postgres
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

---

## ▶️ Run the Backend

Navigate to the backend folder.

```bash
cd backend
```

Run the application.

```bash
mvn spring-boot:run
```

The backend will start at:

```
http://localhost:8080
```

---

## 🌐 Run the Frontend

Open the `frontend` folder.

Run `index.html` using **Live Server** in VS Code.

The frontend will run at:

```
http://127.0.0.1:5500
```

---

## 📌 REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/students` | Get all students |
| GET | `/students/{id}` | Get student by ID |
| POST | `/students` | Add a student |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |

---

## 📸 Screenshots

You can add screenshots of:

- Home Page
- Add Student
- Student List
- PostgreSQL Database
- API Testing in Postman

---

## 👨‍💻 Author

**Ashish Bawne**

- Java Full Stack Developer
- B.Tech in Information Technology

GitHub:
https://github.com/your-github-username

LinkedIn:
https://linkedin.com/in/your-linkedin-profile

---

## 📄 License

This project is created for learning purposes and personal portfolio.
