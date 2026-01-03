import express, { Request, Response, NextFunction } from 'express';
import { json } from 'body-parser';
import { errorHandler } from "./middleware/error"
import { customResponseFormattor } from "./middleware/error"
import { userRoutes } from './routes/user.routes';

interface User {
  readonly id : number;
  username: string;
  email: string;
  isSuperUser?: boolean
}

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(json());
app.use(customResponseFormattor)

// In-memory database
const users: User[] = [
  { id: 1, username: 'user1', email: 'user1@example.com', isSuperUser: false },
  { id: 2, username: 'user2', email: 'user2@example.com', isSuperUser: true },
  { id: 3, username: 'user3', email: 'ykings.saurabh@gmail.com', isSuperUser: true },
  { id: 4, username: 'user4', email: 'saurabh.niec711@gamil.com'}

];

const baseUrl: string = "/api"

// Get all users
app.use(baseUrl, userRoutes) 

// Handle error 
app.use(errorHandler)

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});