# JackBytes - Personal Tech Blog

A full-stack blogging platform built from scratch with Flask backend and React frontend.

## Blog Posts
- [Part 1: Building JackBytes](https://jackbytes.tech/posts/expwbxHgokyNwyHEYs3q)
- [Part 2: Technical Deep Dive](https://jackbytes.tech/posts/BvKgnsU9HbkljTmzhWql)

## Features
- **Content Management**: Create, edit, and publish markdown blog posts
- **AI-Powered Tagging**: Automatic tag suggestions using NLP
- **Authentication**: Firebase Auth with protected admin routes
- **RSS Feed**: Auto-generated XML feed for blog subscribers
- **Responsive Design**: Mobile-first UI with dark mode support
- **Real-time Updates**: Live preview while writing posts

## Tech Stack

### Backend
- **Framework**: Flask (Python)
- **Database**: Firebase Firestore
- **Authentication**: Firebase Admin SDK
- **NLP**: spaCy for tag generation
- **Storage**: Firebase Storage for images

### Frontend
- **Framework**: React + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **State Management**: React Context
- **Markdown**: React Markdown renderer

## Architecture
- RESTful API design
- Protected admin routes with middleware
- Centralized error handling
- Responsive single-page application

## Setup

### Backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Live Site
[jackbytes.tech](https://jackbytes.tech)

**Note**: This was my first full-stack solo project, built to learn modern web development practices and deployment workflows.
