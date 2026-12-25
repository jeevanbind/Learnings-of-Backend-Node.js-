# Learnings-of-Backend-Node.js-
My backend development learning journey covering Node.js, Express.js, REST APIs, MongoDB, authentication and practical backend projects
# Learnings-of-Backend-Node.js-

A structured progression of backend and full-stack web development projects built with **Node.js**, **Express.js**, **MongoDB Atlas (Mongoose)**, **JWT Authentication**, **ImageKit**, and **React (Vite)**. This repository documents my journey from foundational Express servers to role-based APIs and cloud media storage.

---

## Tech Stack & Tools

| Category | Technologies |
| :--- | :--- |
| **Runtime & Framework** | Node.js, Express.js |
| **Database & ODM** | MongoDB Atlas, Mongoose |
| **Authentication & Security** | JSON Web Tokens (JWT), Cookie Parser, Auth Middleware, Environment Variables (`.env`) |
| **Cloud Storage** | ImageKit (`storage.service.js`) |
| **Frontend (P3)** | React, Vite, React Router, Axios |
| **API Testing & Version Control** | Postman, Git & GitHub |

---

## Repository Structure

```text
Backend/
├── P1(Basic)/
│   ├── screenshots/
│   ├── src/app.js
│   ├── index.js
│   └── server.js
├── P2(Implementing REST API methods and storing it in real database)/
│   ├── screenshots/
│   ├── src/
│   │   ├── db/db.js
│   │   ├── models/notes.model.js
│   │   └── app.js
│   ├── package.json
│   └── server.js
├── P3(mini posting project)/
│   ├── screenshots/
│   ├── BACKEND/
│   │   └── src/ (db, models, services/storage.service.js, app.js)
│   └── FRONTEND/frontend/
│       └── src/pages/ (CreatePost.jsx, Feed.jsx)
├── P4(Authentication)/
│   ├── screenshots/
│   ├── src/ (controllers, db, models, routes)
│   ├── personalNotes
│   ├── package.json
│   └── server.js
├── P5(spotify clone having normal user and artist)/
│   ├── screenshots/
│   ├── screenshots-Artist/
│   ├── screenshots-User/
│   ├── src/ (controllers, db, middlewares, models, routes, services)
│   ├── personalNotes
│   └── server.js
├── .gitignore
└── README.md

--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

## Projects Overview 

1>. P1 — Basic Express Server
Foundational project focused on initializing a Node.js backend, setting up Express, and separating server startup (server.js) from application configuration (src/app.js).

Key Concepts: Project initialization (package.json), HTTP server creation, basic routing, and modular Express setup.



2>. P2 — REST API & MongoDB Integration
Extends the basic server with persistent database storage using MongoDB Atlas and Mongoose, implementing RESTful CRUD operations for a notes API.

Key Concepts: Database connection management (src/db/db.js), Mongoose schemas & models (notes.model.js), and REST API methods (POST /notes, GET, etc.) tested with Postman.



3>. P3 — Mini Posting Project (Full Stack)
A full-stack social posting application combining a Node.js/Express backend, MongoDB, ImageKit cloud media storage, and a React (Vite) frontend.

Backend Highlights: Dedicated storage.service.js for ImageKit uploads, post.model.js for storing post captions and image URLs, and REST endpoints for creating and fetching posts.

Frontend Highlights: Animated glassmorphic UI for /create-post (CreatePost.jsx with drag-and-drop image preview and upload states) and a responsive mixe-theme /feed (Feed.jsx).



4>. P4 — Authentication
Backend authentication service structured using the MVC (Model-View-Controller) pattern with dedicated controllers, routes, Token Cretion ,cookie parsing, and user schemas.

Key Concepts: User registration (POST /api/auth/register), protected routes (post.routes.js), user.model.js, cookie-parser, and JWT-based authentication flow.

post.routes.js to Post actual data and test  , that only logged in user able to post



5>. P5 — Spotify Clone (User & Artist Roles)
An advanced backend architecture supporting role-based access control for normal users and artists, complete with audio/media uploads via ImageKit.

Key Concepts:

Separate Mongoose models for user, music, and album (src/models/).

Custom authentication middleware (src/middlewares/auth.middleware.js) allowing artists to create albums/upload music while blocking normal users.

Modular controllers and routes for auth (auth.controller.js, auth.routes.js) and music/album management (music.controller.js, music.routes.js).

Cloud file storage integration (src/services/storage.service.js).

