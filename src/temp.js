var users = [
    { id: 1, username: 'user1', email: 'user1@example.com', isSuperUser: false },
    { id: 2, username: 'user2', email: 'user2@example.com', isSuperUser: true },
    { id: 3, username: 'user3', email: 'ykings.saurabh@gmail.com', isSuperUser: true },
    { id: 4, username: 'user4', email: 'saurabh.niec711@gamil.com' }
];
var findId = 2;
var newUser = users.find(function (u) {
    return u.id === findId;
});
if (newUser) {
    newUser.username = "newUserName";
    newUser.email = "newEmail";
    newUser.isSuperUser = false;
}
console.log("Updated user : ".concat(users[1].email));
