var data = [
    {
        id: 123,
        username: "foo",
        isActive: true,
        designation: "admin"
    },
    {
        id: 124,
        username: "bar",
        isActive: true,
        designation: "Non-admin"
    },
    {
        id: 125,
        username: "alpha",
        isActive: false,
        designation: "admin"
    }
];
// data[0] = { ...data[0], username: "saurabh_kumar"}
// if index is unknow
// delete
// splice(index, 1)
// .filter()    
// data.splice(0, 1)
data = data.filter(function (u) { return u.id !== 125; });
console.log(data);
