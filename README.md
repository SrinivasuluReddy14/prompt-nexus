# Prompt Nexus – AI Prompt Library Application

## Overview

Prompt Nexus is a full-stack web application designed to help users store, organize, and manage AI prompts in one place.

Many users save prompts in notes, chats, or random documents, which becomes difficult to manage over time. This project solves that problem by providing a clean and structured platform where users can:

- View saved prompts
- Add new prompts
- Explore full prompt details
- Track how many times a prompt has been viewed

The goal of this project was to build a beginner-friendly but professionally structured full-stack application using modern technologies.

---

## Live Demo

Frontend URL: Add your deployed frontend link here  
Backend URL: Add your deployed backend link here

---

## GitHub Repository

Add your GitHub repository link here

---

## Tech Stack

### Frontend
- Angular

### Backend
- Django
- Python

### Database
- PostgreSQL

### Cache / View Counter
- Redis

### DevOps / Deployment
- Docker
- Docker Compose

---

## Features

### Prompt Dashboard

Users can view all available prompts in a clean card layout.

Each prompt displays:

- Title
- Complexity level
- View Details button

---

### Add New Prompt

Users can create new prompts by entering:

- Title
- Content
- Complexity (1 to 10)

Validation is included for better user experience.

---

### Prompt Detail Page

Users can open any prompt to see:

- Full title
- Full content
- Complexity level
- Number of views

---

### Redis View Counter

Whenever a prompt detail page is opened, the view count automatically increases.

Redis is used for fast in-memory counting.

---

### Complexity Levels

Prompts are visually categorized using colors:

- Low (1–3) → Green
- Medium (4–7) → Orange
- High (8–10) → Red

This helps users quickly understand prompt difficulty.

---

## Project Structure

```bash
prompt-nexus/
│
├── backend/
│   ├── core/
│   ├── prompts/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── docker-compose.yml
└── README.md