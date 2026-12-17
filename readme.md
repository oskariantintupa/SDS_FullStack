# Task Manager

**Author:** Oskari Antintupa

## Description

Task Manager is a simple full stack web application built using the MERN stack (MongoDB, Express, React and Node.js).

The application allows users to create an account, log in and manage their own tasks. Tasks are stored in a MongoDB database.

The project is based on the Goalsetter application from Traversy Media's MERN Stack tutorial series. The original application was modified into a task management application with some additional functionality and styling.

## Features

- User registration and login
- Add new tasks
- View and delete tasks
- Mark tasks as completed
- Undo completed tasks
- Store tasks in MongoDB
- Responsive user interface

## Technologies

- MongoDB
- Express.js
- React
- Node.js
- Redux
- CSS

## Installation

1. Clone the repository:

   git clone https://github.com/oskariantintupa/SDS_FullStack

2. Navigate to the project directory:

   cd task-manager

3. Install backend dependencies:

   npm install

4. Install frontend dependencies:

   cd frontend
   npm install

5. Return to the project directory:

   cd ..

## Configuration

Create a `.env` file in the project root directory.

Add the following environment variables:

    NODE_ENV=development
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret

You need a MongoDB database connection string to run the application.

## Running the Application

Open two terminals in the project directory.

**Terminal 1 - Backend:**

    npm run server

**Terminal 2 - Frontend:**

    cd frontend
    npm start

The application should open at:

http://localhost:3000

The backend runs at:

http://localhost:5000

## Credits

This project is based on the Goalsetter MERN application by Traversy Media.

Original tutorial project:
https://github.com/bradtraversy/mern-tutorial

The application was modified for the Full Stack course project.
