<div align="center">

# 🌿 Student Hub

### Student Management Dashboard

<p>
  <strong>A clean, responsive React application for managing student records.</strong>
</p>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=323330)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

## 📖 Project Description

**Student Hub** is a modern Student Management Dashboard built with React. It lets users view student records, search students by name, explore a dynamic student details page, and add new students. Student data is stored in the browser using local storage, so newly added records remain available after refreshing the page.

---

## ✨ Application Features

| Feature | Description |
|:---|:---|
| 🏠 **Home Page** | Displays a welcome message and links to key sections |
| 📊 **Dashboard** | Shows total, active, course statistics and recent students |
| 🔍 **Student Search** | Filters the student list by name |
| ➕ **Add Student** | Provides validated student registration fields |
| 👤 **Student Details** | Uses dynamic routes to display complete student information |
| 💾 **Local Storage** | Keeps student data available after browser refresh |
| 📱 **Responsive Design** | Works across desktop, tablet, and mobile devices |
| 🚫 **Custom 404 Page** | Displays a friendly page for invalid routes |

---

## 🛠️ Technologies Used

- **React.js** - Functional components and hooks
- **React Router DOM** - Navigation and dynamic routes
- **JavaScript ES6+** - Application logic
- **CSS3** - Responsive green and teal interface
- **Browser Local Storage** - Persistent student data
- **Vite** - Fast development and production builds

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── common/
│   └── layout/
├── data/
├── hooks/
├── pages/
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

---

## 🚀 Installation

Clone the repository:

```bash
git clone https://github.com/Mokshith1303/react-student-management-dashboard.git
cd react-student-management-dashboard
```

Install dependencies:

```bash
npm install
```

---

## ▶️ Run the Application

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Commands

```bash
npm run build
npm run preview
```

---

## 🧭 Application Routes

| Route | Page |
|:---|:---|
| `/` | Home |
| `/dashboard` | Dashboard |
| `/students` | Students |
| `/students/add` | Add Student |
| `/students/:id` | Student Details |
| `/about` | About |
| `*` | Custom 404 Page |

---

## 📸 Application Screenshots

### Home Page

![Home Page](screenshots/home.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Students Page

![Students Page](screenshots/students.png)

### Add Student Page

![Add Student Page](screenshots/add-student.png)

### Student Details Page

![Student Details Page](screenshots/student-details.png)

### 404 Page

![404 Page](screenshots/not-found.png)

---

## 🌐 Live Deployment

> Live deployment link is not available yet.

---

<div align="center">

**Made with React and a green-teal design**

</div>
