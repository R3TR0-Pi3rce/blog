# Blog Platform

This is a full-stack blog application built with a .NET Core backend and a React frontend. It provides features for user authentication, creating blog posts with a rich text editor, commenting, and more.

## Features

-   **User Authentication:** Secure user registration and login using JWT tokens.
-   **Post Management:** Create, read, update, and delete blog posts.
-   **Rich Text Editor:** A Tiptap-based editor for an enhanced writing experience.
-   **Image Uploads:** Users can upload images to include in their posts.
-   **Commenting System:** Registered users can comment on posts.
-   **User Profiles:** View user profiles and their associated posts.

## Technology Stack

### Backend

-   **.NET 8 (ASP.NET Core):** For building robust and scalable APIs.
-   **Entity Framework Core 8:** As the Object-Relational Mapper (ORM).
-   **SQLite:** For the local development database.
-   **JWT (JSON Web Tokens):** For securing API endpoints.
-   **BCrypt.Net:** For hashing user passwords.
-   **Swashbuckle:** For API documentation (Swagger/OpenAPI).

### Frontend

-   **React 19:** For building the user interface.
-   **Vite:** As the frontend build tool and development server.
-   **React Router:** For client-side routing.
-   **Axios:** For making API requests to the backend.
-   **Tiptap:** For the rich text editing experience.
-   **Lucide React:** For icons.

## Prerequisites

Before you begin, ensure you have the following installed:

-   [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
-   [Node.js](https://nodejs.org/) (which includes npm)

## Getting Started

Follow these steps to get the application running locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <repository-folder>
```

### 2. Backend Setup

Navigate to the backend directory and set up the database and run the server.

```bash
cd backend/Blog.Api

# Restore dependencies
dotnet restore

# Apply database migrations to create the database schema
dotnet ef database update

# Run the application
dotnet run
```

The backend API will be running on the port specified in `Properties/launchSettings.json` (e.g., `https://localhost:7048`).

### 3. Frontend Setup

In a new terminal, navigate to the frontend directory.

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The React application will be running on `http://localhost:5173` by default.

## API Documentation

The API is documented using Swagger. Once the backend is running, you can access the interactive API documentation at:

`https://localhost:7048/swagger`

You can use this interface to explore and test the API endpoints.

## Folder Structure

```
├── backend/            # .NET API Project
│   ├── Blog.Api/
│   └── ...
├── frontend/           # React Frontend Project
│   ├── src/
│   └── ...
├── DEPLOYMENT.md       # Deployment instructions
├── README.md           # This file
└── ...
```
