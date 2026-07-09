# 🤖 AI Interview Coach

An AI-powered interview preparation platform built with **React.js** and the **Groq AI API**. The application generates interview questions based on the user's selected preferences, evaluates answers using AI, and provides personalized feedback to help improve interview performance.

---

## 📖 Project Overview

AI Interview Coach helps students, freshers, and professionals practice interviews in an interactive environment. Users can customize the interview by selecting their preferred language, interview type, job role, experience level, difficulty, and the number of questions. The Groq AI API then generates interview questions and evaluates each response with detailed feedback.

---

## ✨ Features

- 🤖 AI-generated interview questions
- 📝 AI evaluation of every answer
- 💡 Personalized improvement suggestions
- ⭐ Score for each answer
- 📚 Ideal answer provided by AI
- 🌐 Multiple language selection
- 🎯 Interview type selection
- 💼 Job role selection
- 📈 Difficulty levels
- ❓ Custom number of questions
- 🌙 Dark / Light mode
- 📱 Responsive design

---

## 🛠️ Technologies Used

### Frontend

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router DOM
- Axios
- React Icons

### AI

- Groq AI API
- Llama 3.3 70B Versatile Model

### Development Tools

- Vite
- Git
- GitHub
- Vercel

---

## 📂 Project Structure

```text
src
│
├── assets
├── components
│   ├── Navbar
│   ├── Hero
│   ├── InterviewSetup
│   ├── Features
│   ├── HowItWorks
│   ├── Statistics
│   ├── Footer
│   └── ThemeToggle
│
├── context
│   ├── InterviewContext.jsx
│   └── ThemeContext.jsx
│
├── pages
│   ├── Home.jsx
│   ├── Interview.jsx
│   ├── Results.jsx
│   └── NotFound.jsx
│
├── services
│   └── groqApi.js
│
├── styles
├── utils
│
├── App.jsx
└── main.jsx
```

---

## 🚀 Application Workflow

1. Open the application.
2. Select:
   - Language
   - Interview Type
   - Job Role
   - Experience
   - Difficulty
   - Number of Questions

3. Click **Start Interview**.
4. Groq AI generates interview questions.
5. Answer each question.
6. AI evaluates every answer.
7. View:
   - Score
   - Strengths
   - Weaknesses
   - Suggestions
   - Ideal Answer

8. Complete the interview and review the final results.

---

## 📸 Screens

- Home Page
- Interview Setup
- AI Interview Questions
- AI Feedback
- Results Dashboard

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/charanepuri/ai-interview-coach-react-groq-ai.git
```

Navigate into the project:

```bash
cd ai-interview-coach
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_GROQ_API_KEY=YOUR_GROQ_API_KEY
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 🌐 Deployment

The application can be deployed on **Vercel**.

Remember to add the following environment variable during deployment:

```env
VITE_GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

## 👨‍💻 Author

**Epuri Charan Teja**

_Aspiring Front End Developer | Full Stack Developer_

---

## 🔗 Connect With Me

- GitHub: [Profile](https://github.com/charanepuri)

- LinkedIn: [Profile](https://www.linkedin.com/in/charan-teja-972aa9231)

---

## 🌐 Portfolio

- Portfolio(Django): [Link](https://portfolio-site-django.onrender.com)

- Portfolio(React): [Link](https://charan-react-portfolio.vercel.app)

- Portfolio(Flask): [Link](https://flask-developer-dashboard-portfolio.onrender.com)

---

## 📄 License

This project is intended for learning, portfolio, and demonstration purposes.
