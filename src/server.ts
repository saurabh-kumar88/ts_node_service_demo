import express, { Request, Response, NextFunction } from 'express';
import { json } from 'body-parser';
import { errorHandler } from "./middleware/error"
import { customResponseFormattor } from "./middleware/error"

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

// Get all users
app.get('/api/users', (req: Request, res: Response) => {
    // testcode
    // throw new Error("test run time error!")
    // testcode ends
    res.json(users);
});

// find user by id
app.get('/api/users/:id', (req: Request, res: Response) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found!!' });
  res.json(user);
});

// create new user
app.post('/api/users', (req: Request, res: Response) => {
  const { username, email, isSuperUser } = req.body;
  let _isSuperUser = typeof isSuperUser === "boolean" ? isSuperUser: false
 
  if (!username || !email) {
    return res.status(400).json({ message: 'Username and email are required data!' });
  }
 
  const newUser: User = {
    id: users.length + 1,
    username: username,
    email: email,
    isSuperUser: _isSuperUser
  };
 
  users.push(newUser);
  res.status(201).json(newUser);
});

app.use(errorHandler)

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});