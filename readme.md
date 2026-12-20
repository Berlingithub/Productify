## Productify is an e-commerse web application build using PERN stack


# PERN (Postgres, Express, React, Node.js)

# Database
 Place where you store the data
# Express (web framework)
 A web framework is a ready-to-use toolbox for building web faster and more easily

# Why use a web framework?
 Save time
 Makes code cleaner and more organized
 Handles common tasks (like routing, error handling, etc.)   

# Node.js
 It's an javascript runtime and It allows you to run JS on server/browser 

# Frontend Library (React)
 Our favourite frontend lib

# Backend
 - Under the backend I'm going to use Typescript. It's almost same as JS, it just has types and in development you'd like to use TypeScript, it's not for production not for your users, it's only for developers because it's going to allow you to get rid of all kinds of type errors while you are building the application.


# Difference between Sql and No-Sql
  
-- SQL
  1. Structured Data
   - Data is stored in tables with rows and columns, like a spreadsheet.
  2. Uses SQL Language
   - You use structured queries (SELECT, INSERT, etc.) to interect with the database.
  3. Best for Complex Queries
   - Ideal when you need relationships between data like orders and customers

-- NO-SQL
 1. Flexible Data Format
   - Stores data like JSON or key-value pairs- good for changing data shapes
 2. Uses Query Language or API
  - Each NoSQL database has its own way of querying often simpler and faster for certain tasks.
 3. Best for Big Data & Real-Time Apps
  - Great for fast-changing or huge amounts of data   


## Instrucions for actual Building things
-- I'll start with backend and very first thing I'd do is -> npm init -y and then install express using - npm i express
-- I'll also install all other packages in one go - npm install cors dotenv drizzle-orm pg @clerk/express

 express —> Web framework that handles HTTP requests and responses for your Node.js backend.
 cors —> Allows your frontend on a different origin to talk to your backend.
 dotenv —> Loads secret config (API keys, DB URLs) from a .env file into process.env.
 drizzle-orm —> Type-safe ORM that lets you define schemas and query your database in TypeScript.
 pg —> PostgreSQL driver that connects your Node.js app to a Postgres database.
 @clerk/express —> Drop-in authentication SDK for Express (login, sessions, protected routes).

Then I install these things for TypeScript -> npm install -D typescript ts-node nodemon drizzle-kit @types/express @types/cors @types/pg

 - typescript — Adds static typing to JavaScript so you catch errors before running your code.
 - ts-node — Runs TypeScript files directly in Node.js without manually compiling them first.
 - nodemon — Automatically restarts your server whenever you save a file.
 - drizzle-kit — CLI tool for Drizzle to generate database migrations and manage your schema.
 - @types/express — TypeScript type definitions for Express so you get autocomplete and type checking.
 - @types/cors — TypeScript type definitions for the cors package.
 - @types/pg — TypeScript type definitions for the pg PostgreSQL driver.

Then just write an simple code to check whether everything works. For that made changes in package.json file specially in scripts to - 
  - "dev": "tsx src/index.ts",
  -  "build": "tsc"
and then run npm run dev. It will compile TS code into JS

