# Pet Adoption Management System

A full-stack web application for managing pet adoptions, built with the MERN stack (MongoDB, Express, React, Node.js). This system facilitates the entire adoption process, from listing pets to processing user applications, secured with robust authentication and enhanced with real-time notifications.

## Features

-   **Authentication & Security**:
    -   Secure login/registration using JWT stored in **HTTP-Only Cookies**.
    -   **Single Session Enforcement**: Invalidates previous sessions upon new login.
    -   Role-Based Access Control (RBAC) for User and Admin.

-   **Pet Management (Admin)**:
    -   Add, edit, and delete pet listings.
    -   **Cloudinary Integration**: Direct image uploads for pet photos.

-   **Adoption Workflow**:
    -   Users can view pets with advanced filtering (Species, Breed, Search).
    -   Users can submit adoption applications.
    -   Admins review applications (Approve/Reject).

-   **Real-time Notifications**:
    -   **Firebase Cloud Messaging (FCM)**: Push notifications for application status updates.
    -   Toast notifications for immediate feedback.

-   **Modern UI/UX**:
    -   Responsive design using **TailwindCSS**.
    -   **React Data Table**: Server-side pagination and sorting for pet listings.

## Tech Stack

-   **Frontend**: React (Vite), TypeScript, TailwindCSS, React Query (via Axios), Firebase SDK.
-   **Backend**: Node.js, Express, MongoDB (Mongoose), Firebase Admin SDK, JWT.
-   **DevOps/Tools**: Swagger (API Docs), Cloudinary, Nodemon.

## API Documentation (Swagger)

The backend provides interactive API documentation via Swagger UI.

1.  **Access Swagger UI**:
    Start the backend server and navigate to:
    ```
    http://localhost:5000/api-docs
    ```

2.  **Available Endpoints**:
    -   `Auth`: Register, Login, Refresh Token, Logout.
    -   `Pets`: Get All (Public), Create/Update/Delete (Admin).
    -   `Applications`: Submit (User), View/Update Status (Admin).
    -   `Notifications`: Send custom notifications.

## Getting Started

### 1. Prerequisites
-   Node.js (v16+)
-   MongoDB Atlas URI
-   Cloudinary Account (Cloud Name, API Key, Secret)
-   Firebase Project (Service Account & Web Config)

### 2. Installation

**Clone the repository:**
```bash
git clone <repository-url>
cd pet-management-system
```

**Backend Setup:**
```bash
cd server
npm install
```

**Frontend Setup:**
```bash
cd ../client
npm install
```

### 3. Environment Variables

Create `.env` files in both `server` and `client` directories.

**Backend (`server/.env`):**
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_complex_jwt_secret
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_client_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."
```

**Frontend (`client/.env`):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_VAPID_KEY=your_vapid_key
```

### 4. Running the App

**Start Backend:**
```bash
cd server
npm run dev
```

**Start Frontend:**
```bash
cd client
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## Deployment

### Render (Backend)
1.  Repo: `server` subdirectory (Root Directory).
2.  Build Command: `npm install && npm run build`.
3.  Start Command: `npm start`.
4.  Add all backend `.env` variables to Render.

### Vercel (Frontend)
1.  Repo: `client` subdirectory (Root Directory).
2.  Framework Preset: Vite.
3.  Add all frontend `.env` variables.
4.  **Important**: Set `VITE_API_URL` to your Render backend URL.
