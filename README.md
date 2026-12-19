# Feedback Portal

A modern and responsive Feedback Portal built using **Next.js, TypeScript, and Tailwind CSS**. This application allows users to submit feedback, provide ratings, view submitted feedback, and manage feedback entries through API integration.

## 🚀 Features

- **Submit Feedback** – Users can submit their name, message, rating, and category.
- **View Feedback** – Display all submitted feedback dynamically.
- **Edit Feedback** – Update existing feedback.
- **Delete Feedback** – Remove selected feedback entries.
- **Star Ratings** – Provide ratings from 1 to 5.
- **Feedback Categories** – Organize feedback by category.
- **REST API Integration** – Handle CRUD operations using Next.js API routes.
- **JSON Data Storage** – Store feedback records in a JSON file.
- **Responsive Design** – Works across desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Node.js
- REST API
- JSON

## 📂 Project Structure

```text
feedback-portal/
├── app/
│   ├── api/
│   │   └── feedback/
│   │       ├── [id]/
│   │       │   └── route.ts
│   │       └── route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Navbar.tsx
│   ├── FeedbackForm.tsx
│   └── FeedbackList.tsx
├── lib/
│   ├── feedback.ts
│   └── validation.ts
├── data/
│   └── feedback.json
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd feedback-portal
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Open in browser

```text
http://localhost:3000
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/feedback` | Retrieve all feedback |
| POST | `/api/feedback` | Submit new feedback |
| PUT | `/api/feedback/[id]` | Update feedback |
| DELETE | `/api/feedback/[id]` | Delete feedback |

## 📸 Project Overview

The Feedback Portal provides a simple interface for collecting and managing user feedback. It demonstrates frontend development, backend API integration, data handling, and CRUD functionality using Next.js.

## 🎯 Learning Outcomes

- Understanding Next.js App Router.
- Building REST API endpoints.
- Implementing CRUD operations.
- Working with TypeScript.
- Managing application data using JSON.
- Creating responsive user interfaces with Tailwind CSS.

## 👨‍💻 Author

**Thoufeek T**

Computer Science and Engineering Student

## 📄 License

This project was developed for educational and learning purposes.
