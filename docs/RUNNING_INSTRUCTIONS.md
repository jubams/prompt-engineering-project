# ApexGift - Running Instructions

This document provides instructions on how to set up and run the ApexGift application, which includes a React frontend and a Node.js/Express backend with Supabase for database management.

## 1. Prerequisites

Before you begin, ensure you have the following installed:

*   **Node.js**: [https://nodejs.org/](https://nodejs.org/) (LTS version recommended)
*   **npm**: Comes with Node.js
*   **Git**: [https://git-scm.com/](https://git-scm.com/)

## 2. Supabase Setup

ApexGift uses [Supabase](https://supabase.com/) for its database. You'll need to create a new project and set up the necessary tables.

1.  **Create a Supabase Project**:
    *   Go to [Supabase](https://supabase.com/) and sign up or log in.
    *   Click "New project" and follow the instructions to create a new project.

2.  **Get Supabase Credentials**:
    *   Once your project is created, navigate to `Settings > API`.
    *   Copy your **Project URL** and `anon` **public key**. You will need these for the backend `.env` file.

3.  **Create Database Tables**:
    *   Go to `Table Editor`.
    *   Click `+ New table` and create the `chat_sessions` table with the following columns:
        *   `id`: `uuid` (Primary Key, Default Value: `gen_random_uuid()`)
        *   `created_at`: `timestampz` (Default Value: `now()`)
        *   `file_content`: `text` (Nullable)
        *   `extracted_data`: `jsonb` (Nullable)
        *   `gift_ideas`: `text` (Nullable)
        *   `personalized_message`: `text` (Nullable)
        *   `messages`: `jsonb` (Default Value: `[]`)
    *   Click `+ New table` again and create the `messages` table with the following columns:
        *   `id`: `uuid` (Primary Key, Default Value: `gen_random_uuid()`)
        *   `chat_id`: `uuid` (Foreign Key, links to `chat_sessions.id`)
        *   `sender`: `text` (e.g., 'user', 'ai')
        *   `message`: `text`
        *   `created_at`: `timestampz` (Default Value: `now()`)
    *   **Set up Foreign Key Relationship**: For the `messages` table, set up a foreign key constraint on `chat_id` that references `chat_sessions.id`.

## 3. Gemini API Key

ApexGift uses the Gemini API for AI functionalities.

1.  **Get a Gemini API Key**:
    *   Go to [Google AI Studio](https://aistudio.google.com/app/apikey) and create an API key.

## 4. Backend Setup

1.  **Navigate to the backend directory**:
    ```bash
    cd backend
    ```
2.  **Create a `.env` file**:
    Create a file named `.env` in the `backend` directory with the following content, replacing the placeholders with your actual keys:
    ```
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    SUPABASE_URL=YOUR_SUPABASE_URL
    SUPABASE_KEY=YOUR_SUPABASE_ANON_KEY
    PORT=5000 # Or any other port you prefer
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Start the backend server**:
    ```bash
    npm run dev
    ```
    The backend server should start on `http://localhost:5000` (or your chosen PORT).

## 5. Frontend Setup

1.  **Navigate to the frontend directory**:
    ```bash
    cd frontend
    ```
2.  **Create a `.env` file**:
    Create a file named `.env` in the `frontend` directory with the following content:
    ```
    VITE_API_BASE_URL=http://localhost:5000/api
    ```
    Ensure the `PORT` matches the one you set in the backend `.env` file.
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Start the frontend development server**:
    ```bash
    npm run dev
    ```
    The frontend application should open in your browser, typically at `http://localhost:5173/`.

## 6. Usage

*   **New Chat**: Click the "+ New Chat" button in the sidebar to start a fresh conversation.
*   **Upload File**: Use the upload icon in the header to upload `.txt`, `.pdf`, or `.docx` files. The AI will process the file and provide gift recommendations and a personalized message.
*   **Chat History**: Your chat sessions will appear in the sidebar. Click on a session to load its history.
*   **Theme Toggle**: Use the sun/moon icon in the header to switch between light and dark themes.

Enjoy using ApexGift!
