const users = [
  { id: 1, username: 'user1', email: 'user1@example.com', isSuperUser: false },
  { id: 2, username: 'user2', email: 'user2@example.com', isSuperUser: true },
  { id: 3, username: 'user3', email: 'ykings.saurabh@gmail.com', isSuperUser: true },
  { id: 4, username: 'user4', email: 'saurabh.niec711@gamil.com'}

];

const findId: number = 2

const deleteUser = users.findIndex(function(u) {
    return u.id === findId
})

if (deleteUser){
    users.splice(deleteUser, 1)
}




console.log(`Updated user : ${users[1].email}`)
