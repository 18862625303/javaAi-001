# Full-Stack Configurable Component System

This project is a complete, full-stack solution for a reusable and configurable website component system, built with Vue.js on the frontend and Node.js on the backend. It allows developers to define website components (like banners, navbars, and footers) through a backend configuration, which is then securely loaded by the frontend.

## Core Features

- **Multi-Component Architecture**: Easily manage configurations for different components (`CommonNavbar`, `CommonBanner`, `CommonFooter`).
- **Dynamic Configuration**: Component appearance and data are fully controlled by a backend configuration.
- **Security-First**: Configurations are encrypted (AES-256) at rest and in transit. API access is protected by token authentication.
- **Performance Optimized**: Frontend includes caching, resource lazy-loading, and skeleton screens.
- **Developer-Friendly**: A monorepo setup with simple commands to install, run, and manage the entire stack.

## Tech Stack

- **Frontend**: Vue 3.4+, Vite 5+, TypeScript 5, Axios, crypto-js
- **Backend**: Node.js 22+, Express 4+, MySQL 8+
- **Development**: `concurrently` for unified process management, `nodemon` for backend hot-reloading.

---

## Project Structure

```
.
├── backend/                # Node.js + Express Backend
│   ├── middleware/         # Express middleware (e.g., auth.js)
│   ├── routes/             # API routes (e.g., config.js)
│   ├── utils/              # Utility functions (e.g., crypto.js)
│   ├── .env.example        # Environment variable template
│   ├── db.sql              # MySQL database schema
│   ├── index.js            # Express server entry point
│   └── package.json
├── frontend/               # Vue.js + Vite Frontend
│   ├── src/
│   │   ├── assets/         # Static assets
│   │   ├── components/     # Reusable Vue components
│   │   ├── composables/    # Vue composables (e.g., useConfig.ts)
│   │   ├── directives/     # Custom Vue directives (e.g., lazyLoad.ts)
│   │   ├── services/       # API communication layer (api.ts)
│   │   ├── types/          # TypeScript type definitions
│   │   ├── utils/          # Frontend utility functions
│   │   ├── App.vue         # Main application component
│   │   └── main.ts         # Frontend entry point
│   ├── .env                # Environment variables (VITE_API_BASE_URL)
│   └── package.json
├── package.json            # Root package.json for monorepo management
└── README.md               # This file
```

---

## Quick Start: Setup and Run

Follow these steps to get the entire application running locally.

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v20 or higher)
- [MySQL](https://www.mysql.com/) (v8 or higher)
- An API client like [Postman](https://www.postman.com/) or curl for managing configurations.

### 2. Clone the Repository

```bash
git clone <your-repository-url>
cd <repository-name>
```

### 3. Configure Environment Variables

You need to set up `.env` files for both the backend and frontend.

- **Backend**:
  - `cd backend`
  - `cp .env.example .env`
  - Edit `.env` with your actual database credentials, and generate your own secret keys for `AES_KEY`, `AES_IV`, `API_TOKEN_SECRET`, and `ADMIN_TOKEN_SECRET`. **Do not use the placeholder values.**

- **Frontend**:
  - The `frontend/.env` file is already created with the default backend URL (`http://localhost:3001/api`). If your backend runs on a different port, update it accordingly.

### 4. Setup the Database

- Start your MySQL server.
- Connect to your MySQL instance and run the script located in `backend/db.sql`. This will create the `website_components` database and the `component_configs` table.

  ```sql
  -- Example using MySQL client:
  mysql -u your_user -p < backend/db.sql
  ```

### 5. Install Dependencies

From the **root directory**, run the `install:all` script. This will install dependencies for the root, frontend, and backend projects.

```bash
npm run install:all
```

### 6. Run the Application

From the **root directory**, run the `dev` script. This will start both the backend and frontend development servers concurrently.

```bash
npm run dev
```

- Backend will be running on `http://localhost:3001`.
- Frontend will be running on `http://localhost:5173` (or another port if 5173 is busy).

You should now be able to open the frontend URL in your browser and see the components in their loading (skeleton) state.

---

## Configuration Management

To make the components display data, you must add configurations to the database via the admin API endpoint.

- **Endpoint**: `POST /api/admin/save-config`
- **Method**: `POST`
- **Headers**:
  - `Content-Type`: `application/json`
  - `Authorization`: `Bearer <your_admin_token_secret_string>` (Use the value from your backend `.env` file)
- **Body**:

  ```json
  {
    "projectId": "default_project",
    "componentType": "CommonNavbar",
    "configData": {
      "logo": {
        "url": "https://vuejs.org/images/logo.png",
        "alt": "Vue Logo",
        "height": "40px"
      },
      "navLinks": [
        { "text": "Home", "url": "/" },
        { "text": "About", "url": "/about" },
        { "text": "Docs", "url": "https://vuejs.org", "target": "_blank" }
      ],
      "backgroundColor": "#ffffff",
      "isSticky": true
    }
  }
  ```

**To Do:** Send a `POST` request for each component (`CommonNavbar`, `CommonBanner`, `CommonFooter`) with `projectId` set to `default_project`. Once you've added the configurations, refresh the frontend page to see them rendered.

---

## How to Extend: Adding a New Component

Let's say you want to add a new `CommonContent` component.

1.  **Backend (No changes needed!)**: The existing `/api/get-config` and `/api/admin/save-config` endpoints are generic and will work for any new `componentType`.

2.  **Frontend**:
    1.  **Define Type**: Add a `ContentConfig` interface to `frontend/src/types/config.ts`.
    2.  **Create Component**: Create a new file `frontend/src/components/CommonContent.vue`.
    3.  **Implement Logic**: Inside the new component, use the `useConfig` composable:
        ```javascript
        const { config, isLoading, isError } = useConfig<ContentConfig>('your_project_id', 'CommonContent');
        ```
    4.  **Add to Page**: Import and use `<CommonContent>` in `App.vue` or any other view.

3.  **Add Configuration**: Use the admin API to `POST` a new configuration with `"componentType": "CommonContent"`.

---

## Security Notes

- **Secret Management**: The security of this system relies heavily on your environment variables. **Never commit your `.env` files to version control.**
- **Tokens**: The bearer tokens are static and shared. For higher security applications, consider implementing a proper JWT-based authentication system with user logins and token expiry.
- **Frontend Keys**: The encryption keys in the frontend are obfuscated but not truly secure. This is a trade-off for a client-side application that needs to decrypt data. In a scenario with highly sensitive data, consider server-side rendering or a different architectural approach.
