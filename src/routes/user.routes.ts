import { Router, Request, Response } from "express"

interface User {
  readonly id : number;
  username: string;
  email: string;
  isSuperUser?: boolean
}

// In-memory database
const users: User[] = [
  { id: 1, username: 'user1', email: 'user1@example.com', isSuperUser: false },
  { id: 2, username: 'user2', email: 'user2@example.com', isSuperUser: true },
  { id: 3, username: 'user3', email: 'ykings.saurabh@gmail.com', isSuperUser: true },
  { id: 4, username: 'user4', email: 'saurabh.niec711@gamil.com'}

];


export const userRoutes: Router = Router()

// Get all users
userRoutes.get('/users', (req: Request, res: Response) => {
    // testcode
    // throw new Error("test run time error!")
    // testcode ends
    res.json(users);
});

// find user by id
userRoutes.get('/user/:id', (req: Request, res: Response) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found!!' });
  res.json(user);
});

// create new user
userRoutes.post('/', (req: Request, res: Response) => {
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


// edit user
userRoutes.patch('/edit/user/:id', (req: Request, res: Response) => {
  
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user){
    return res.status(404).json({ message: 'User not found!!' });
  }
  const newUserName: string = req.body.username
  const newEmail: string = req.body.email
  const newIsSuperUser: boolean = req.body.isSuperUser

  // Update the logic, when actual DB will be used!
  if(newUserName){
    user.username = newUserName
  }

  if(newEmail){
    user.email = newEmail
  }

  if(newIsSuperUser){
    user.isSuperUser = newIsSuperUser
  }
  
  return res.status(200).json({message: "Data has been updated!!"})
});

// delete user

userRoutes.delete('/delete/user/:id', (req: Request, res: Response) => {
  
  const findId: number = Number(req.params.id)
  if (Number.isNaN(findId)){
    res.status(500).send({message: "Invalid request !"})
  }
  
  const deleteUser = users.findIndex(function(u) {
    return u.id === findId
})

// Update logic when DB will be integrated
if (!deleteUser){
    return res.status(404).json({message: `Given user '${findId}' not found!`})
}

try{
    if (deleteUser){
    users.splice(deleteUser, 1)
    res.status(200).json({message: "User deleted successfuly!"})
    }
}
catch (err){
    if (err instanceof Error){
        console.log(err.message)
    }
    else{
        console.log(`Error : ${err}`)
    }
    return res.status(500).json({message: "Internal Server Error !"})

 }

});