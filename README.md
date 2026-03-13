# AI Assisted Journal System

This project allows users to write journal entries after immersive nature sessions like forest, ocean, or mountain.

The system stores journal entries and provides simple emotion analysis and insights.

## Features

- Create journal entries
- Emotion analysis API
- Insights API
- Simple frontend journal page

## Tech Stack

Backend
- Node.js
- Express.js

Frontend
- HTML
- JavaScript

## API Endpoints

POST /api/journal  
Create a new journal entry

GET /api/journal/:userId  
Fetch all journal entries of a user

POST /api/journal/analyze  
Analyze emotion from journal text

GET /api/journal/insights/:userId  
Get overall insights

## How to Run

1 Install dependencies

npm install

2 Start server

node server.js

3 Open frontend

Open public/index.html with Live Server