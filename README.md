# RECLAIM – Smart Lost & Found Platform

A MERN stack web application designed to simplify the process of reporting, discovering, and claiming lost and found items within a campus or community.

## Project Overview

RECLAIM provides a centralized platform where users can report lost belongings, register found items, browse available listings, discover potential matches, and submit ownership claims.

The platform aims to make the lost-and-found process more organized, accessible, and efficient.

## Features

- User Registration and Login
- JWT-based Authentication
- Report Lost Items
- Report Found Items
- Browse and Search Items
- Filter Items by Category, Location and Type
- Individual Item Details
- Smart Matching Based on Category, Location and Description Keywords
- Submit Ownership Claims
- Accept or Reject Claims
- Item Status Tracking
- Responsive User Interface

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Architecture

```text
RECLAIM/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components.jsx
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── README.md
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Shreyagupta106/reclaim-lost-found-shreya.git
cd reclaim-lost-found-shreya
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Overview

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get authenticated user |
| GET | /api/items | Browse items |
| POST | /api/items | Report an item |
| GET | /api/items/:id | Get item details |
| PUT | /api/items/:id | Update item |
| DELETE | /api/items/:id | Delete item |
| POST | /api/claims | Submit a claim |
| GET | /api/claims | View claims |
| GET | /api/matching/:id | Find potential matches |

Protected endpoints require a valid JWT bearer token.

## Matching Logic

RECLAIM uses a rule-based matching approach.

Potential matches are identified using:
- Item category
- Location similarity
- Shared description keywords
- Opposite Lost/Found item types

The matching score helps users identify potentially related listings.

**Note:** This is a rule-based matching system, not an AI or machine learning model.

## Testing and Verification

The following workflows were manually tested:

- User registration and login
- Protected route authentication
- Reporting lost items
- Reporting found items
- Browsing item listings
- Submitting ownership claims using separate accounts
- Accepting claims as the item owner
- Updating item status after claim acceptance
- Backend and MongoDB connectivity

Frontend production build was verified successfully using:

```bash
npm run build
```

## AI-Assisted Development Experience

AI tools were used as development assistants during the project. Their suggestions and generated code were reviewed and tested rather than treated as automatically correct.

### Development Activities

1. **Project Planning:** ChatGPT assisted with breaking down the problem, planning the MERN architecture, and organizing backend development tasks.

2. **Backend Development:** ChatGPT provided implementation guidance for authentication, item management, claims, and matching APIs. API workflows were independently tested.

3. **Code Review with Code0:** Code0 was used to review the GitHub repository, inspect the project structure, and identify architectural issues, missing frontend workflows, and potential improvements.
   - **Independent Verification:** Reviewed the identified issues in VS Code, inspected relevant source files, and manually tested application workflows.
   - **Outcome:** The review findings helped identify areas requiring improvement and guided subsequent development and verification.

4. **Frontend Implementation:** OpenAI Codex in VS Code was used to inspect and assist with implementing frontend pages, navigation, claims functionality, and UI improvements.

5. **Build and Workflow Verification:** The frontend production build and major application workflows were checked after implementation.

AI-generated suggestions and code were reviewed and tested during development rather than treated as automatically correct.

## Current Limitations

- No dedicated image upload/storage integration.
- Matching uses rule-based scoring rather than machine learning.
- The application is currently configured for local development.
- Production deployment and additional automated testing can be added in future versions.

## Future Enhancements

- Image upload and cloud storage
- Email notifications for claims
- Advanced matching algorithms
- Admin dashboard
- Automated testing
- Production deployment

## Author

**Shreya Gupta**

MCA Student | Software Developer

GitHub: https://github.com/Shreyagupta106

---

*RECLAIM – Helping lost belongings find their way back.*

## Screenshots

### Landing Page
![Landing Page](screenshots/landing-page.png)

### Login Page
![Login Page](screenshots/login-page.png)

### Dashboard
![Dashboard](screenshots/dashboard-page.png)

### Report Lost / Found
![Reporting Page](screenshots/reporting-page.png)

### Claims
![Claims Page](screenshots/claims-page.png)
